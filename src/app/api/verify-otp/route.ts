import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyOTP, sendSuccessSMS } from '@/lib/msg91';
import { createServerClient, DATABASE_ID, COLLECTIONS, NodeID, Query } from '@/lib/appwrite';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { VerifyOTPSchema, VerifyOTPInput, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'OTP_VERIFY', 'verify-otp');
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();

    // Validate input against schema
    let validatedData: VerifyOTPInput;
    try {
      validatedData = await VerifyOTPSchema.parseAsync(body);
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

    // Extract validated and sanitized data
    const { name, mobile: cleanMobile, email, shortDescription, userType, fullAddress, pincode, googleLocation, otp, reqId } = validatedData;
    const formattedPhone = `+91${cleanMobile}`;

    // Check if this is a fallback case (no OTP verification needed)
    const isFallback = reqId === 'fallback-no-otp' || reqId === 'international-no-otp';

    if (!isFallback) {
      console.log('[API] Verifying OTP...');
      const verifyResult = await verifyOTP(cleanMobile, otp, reqId);

      if (!verifyResult.success) {
        return NextResponse.json(
          { success: false, error: verifyResult.error || 'Invalid OTP' },
          { status: 400 }
        );
      }
      console.log('[API] OTP verified. Creating/updating user...');
    } else {
      console.log('[API] Fallback mode - skipping OTP verification. Creating/updating user...');
    }

    const { databases } = createServerClient();

    try {
      // Generate customer ID based on user type
      const generateCustomerId = async (type: string) => {
        let prefix = '';
        switch (type) {
          case 'owner':
            prefix = 'own';
            break;
          case 'seeker':
            prefix = 'seeker';
            break;
          case 'services':
            prefix = 'prs';
            break;
          default:
            prefix = 'own';
        }

        // Get count of existing customers with this prefix
        const allCustomers = await databases.listDocuments(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          [Query.limit(5000)]
        );

        // Filter customers with matching prefix
        const matchingCustomers = allCustomers.documents.filter(doc => 
          doc.customer_type && doc.customer_type.startsWith(prefix)
        );

        const serialNumber = matchingCustomers.length + 1;
        return `${prefix}${String(serialNumber).padStart(3, '0')}`;
      };

      const existingOwners = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.OWNER_DETAILS,
        [Query.equal('mobile', cleanMobile)]
      );

      let userId: string;

      if (existingOwners.documents.length > 0) {
        const existingOwner = existingOwners.documents[0];
        userId = existingOwner.$id;

        const updateData: any = {
          customer_name: name.trim(),
          mobile: cleanMobile,
          short_description: shortDescription.trim(),
          full_address: fullAddress.trim(),
          pincode: pincode.trim(),
        };
        
        // Only include email if it's provided and valid
        if (email && email.trim()) {
          updateData.email_id = email.trim();
        }

        // Only include google_location if provided
        if (googleLocation && googleLocation.trim()) {
          updateData.google_location = googleLocation.trim();
        }

        await databases.updateDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          userId,
          updateData
        );

        console.log('[API] Updated existing owner');
      } else {
        // Generate new customer ID
        const customerId = await generateCustomerId(userType);

        const createData: any = {
          customer_name: name.trim(),
          mobile: cleanMobile,
          customer_type: customerId,
          short_description: shortDescription.trim(),
          full_address: fullAddress.trim(),
          pincode: pincode.trim(),
        };
        
        // Only include email if it's provided and valid
        if (email && email.trim()) {
          createData.email_id = email.trim();
        }

        // Only include google_location if provided
        if (googleLocation && googleLocation.trim()) {
          createData.google_location = googleLocation.trim();
        }

        const newOwner = await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          NodeID.unique(),
          createData
        );

        userId = newOwner.$id;
        console.log('[API] Created new owner');

        // Send success SMS for new registration
        try {
          const smsResult = await sendSuccessSMS(cleanMobile, {
            name: name.trim(),
          });
          if (smsResult.success) {
            console.log('[API] Registration success SMS sent');
          } else {
            console.error('[API] SMS sending failed');
          }
        } catch (smsError: any) {
          // Don't fail the request if SMS fails
          console.error('[API] Failed to send registration success SMS');
        }
      }

      return NextResponse.json({
        success: true,
        userId: userId,
        message: 'Phone verified successfully',
      });
    } catch (dbError: any) {
      console.error('[API] Appwrite Error:', dbError);
      return createSecureErrorResponse(dbError, 500);
    }
  } catch (error: any) {
    console.error('[API] Verify OTP Error:', error);
    return createSecureErrorResponse(error, 500);
  }
}
