import { NextRequest, NextResponse } from 'next/server';
import { sendSuccessSMS } from '@/lib/msg91';
import { createServerClient, DATABASE_ID, COLLECTIONS, NodeID, Query } from '@/lib/appwrite';

export async function POST(request: NextRequest) {
  try {
    const { name, mobile, email } = await request.json();

    if (!name || !mobile) {
      return NextResponse.json(
        { success: false, error: 'Name and mobile number are required' },
        { status: 400 }
      );
    }

    if (name.trim().length < 3) {
      return NextResponse.json(
        { success: false, error: 'Name must be at least 3 characters' },
        { status: 400 }
      );
    }

    const mobileRegex = /^[6-9]\d{9}$/;
    const cleanMobile = mobile.replace(/\D/g, '');

    if (!mobileRegex.test(cleanMobile)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit Indian mobile number' },
        { status: 400 }
      );
    }

    const { databases } = createServerClient();

    try {
      // Check if customer already exists
      const existingCustomers = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.OWNER_DETAILS,
        [Query.equal('mobile', cleanMobile)]
      );

      let userId: string;

      if (existingCustomers.documents.length > 0) {
        // Update existing customer
        const existingCustomer = existingCustomers.documents[0];
        userId = existingCustomer.$id;

        await databases.updateDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          userId,
          {
            customer_name: name.trim(),
            mobile: cleanMobile,
            email_id: email?.trim() || '',
          }
        );

        console.log(`[API] Updated existing customer: ${userId}`);
      } else {
        // Generate customer ID for new customer
        const allCustomers = await databases.listDocuments(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          [Query.limit(5000)]
        );

        const ownersCount = allCustomers.documents.filter(doc => 
          doc.customer_type && doc.customer_type.startsWith('own')
        ).length;

        const customerId = `own${String(ownersCount + 1).padStart(3, '0')}`;

        // Create new customer
        const newCustomer = await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          NodeID.unique(),
          {
            customer_name: name.trim(),
            mobile: cleanMobile,
            email_id: email?.trim() || '',
            customer_type: customerId,
          }
        );

        userId = newCustomer.$id;
        console.log(`[API] Created new customer: ${userId} with customer ID: ${customerId}`);

        // Send success SMS for new registration
        try {
          console.log('[API] Attempting to send registration success SMS to:', cleanMobile);
          const smsResult = await sendSuccessSMS(cleanMobile, {
            name: name.trim(),
          });
          console.log('[API] SMS result:', smsResult);
          if (smsResult.success) {
            console.log('[API] Registration success SMS sent');
          } else {
            console.error('[API] SMS sending failed:', smsResult.error);
          }
        } catch (smsError: any) {
          // Don't fail the request if SMS fails
          console.error('[API] Failed to send registration success SMS:', smsError.message);
        }
      }

      return NextResponse.json({
        success: true,
        userId: userId,
        message: 'Customer record created/updated successfully',
      });
    } catch (dbError: any) {
      console.error('[API] Appwrite Error:', dbError);
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to create customer record',
          details: dbError.message,
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error('[API] Create Customer Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

