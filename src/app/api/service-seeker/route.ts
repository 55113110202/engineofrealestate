import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServerClient, DATABASE_ID, COLLECTIONS, NodeID } from '@/lib/appwrite';
import { sendSuccessSMS, REACH_US_TEMPLATE_ID } from '@/lib/msg91';
import { sendServiceRequestEmail } from '@/lib/pica-email';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { ServiceSeekerFullSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'SUBMIT', 'service-seeker');
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();

    // Validate input
    let validatedData;
    try {
      validatedData = await ServiceSeekerFullSchema.parseAsync(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = handleValidationError(error);
        return NextResponse.json(
          { success: false, error: 'Validation failed', details: errors },
          { status: 400 }
        );
      }
      throw error;
    }

    // Extract validated data
    const {
      name,
      mobile_number: cleanMobile,
      email,
      otp_code,
      otp_verified,
      selected_service,
      requirement_description,
      property_description,
      property_address,
      property_photos,
    } = validatedData;

    const { databases } = createServerClient();

    // Prepare document data
    const documentData: any = {
      name: name.trim(),
      mobile_number: cleanMobile,
      email: email?.trim() || '',
      otp_code: otp_code?.trim?.() || '',
      otp_verified: otp_verified,
      selected_service: selected_service,
      requirement_description: requirement_description?.trim?.() || '',
    };

    // Add property details if applicable
    if (selected_service === 'property_to_sell' || selected_service === 'property_to_rent') {
      documentData.property_description = property_description?.trim() || '';
      documentData.property_address = property_address?.trim() || '';
      // Convert property_photos array to comma-separated string if provided
      if (property_photos && Array.isArray(property_photos) && property_photos.length > 0) {
        documentData.property_photos = property_photos.join(',');
      } else if (typeof property_photos === 'string') {
        documentData.property_photos = property_photos;
      } else {
        documentData.property_photos = '';
      }
    }

    console.log('[API] Creating document with data:', documentData);
    console.log('[API] Database ID:', DATABASE_ID);
    console.log('[API] Collection ID:', COLLECTIONS.SERVICE_SEEKER);

    // Create document in Appwrite
    const document = await databases.createDocument(
      DATABASE_ID,
      COLLECTIONS.SERVICE_SEEKER,
      NodeID.unique(),
      documentData
    );

    console.log('[API] Service seeker data saved:', document.$id);

    // Send success SMS
    try {
      console.log('[API] Attempting to send success SMS to:', cleanMobile);
      // Use reach-us specific template ID
      const smsResult = await sendSuccessSMS(cleanMobile, {
        name: name.trim(),
      }, REACH_US_TEMPLATE_ID);
      console.log('[API] SMS result:', smsResult);
      if (smsResult.success) {
        console.log('[API] Success SMS sent to service seeker');
      } else {
        console.error('[API] SMS sending failed:', smsResult.error);
      }
    } catch (smsError: any) {
      // Don't fail the request if SMS fails
      console.error('[API] Failed to send success SMS:', smsError.message);
      console.error('[API] SMS Error stack:', smsError.stack);
    }

    // Send email notification to pe@perealtors.com
    try {
      console.log('[API] Attempting to send service request email');
      const emailResult = await sendServiceRequestEmail({
        documentId: document.$id,
        name: name.trim(),
        mobile: cleanMobile,
        email: email?.trim() || undefined,
        selectedService: selected_service,
        requirementDescription: requirement_description?.trim() || undefined,
        propertyDescription: property_description?.trim() || undefined,
        propertyAddress: property_address?.trim() || undefined,
        propertyPhotos: property_photos || undefined,
      });

      console.log('[API] Email result:', emailResult);
      if (emailResult.success) {
        console.log('[API] Service request email sent successfully');
      } else {
        console.error('[API] Email sending failed:', emailResult.error);
      }
    } catch (emailError: any) {
      // Don't fail the request if email fails
      console.error('[API] Failed to send service request email:', emailError.message);
      console.error('[API] Email Error stack:', emailError.stack);
    }

    return NextResponse.json({
      success: true,
      documentId: document.$id,
      message: 'Your request has been submitted successfully',
    });
  } catch (error: any) {
    console.error('[API] Service Seeker Error:', error);
    console.error('[API] Error Message:', error.message);
    console.error('[API] Error Stack:', error.stack);
    if (error.response) {
      console.error('[API] Appwrite Response:', {
        status: error.response.status,
        headers: error.response.headers,
        data: error.response.data,
      });
    }
    return createSecureErrorResponse(error, 500);
  }
}

