import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const mobile = searchParams.get('mobile');

    if (!mobile) {
      return NextResponse.json(
        { success: false, error: 'Mobile number is required' },
        { status: 400 }
      );
    }

    const cleanMobile = mobile.replace(/\D/g, '');

    console.log('[API] Searching properties for mobile:', cleanMobile);

    const { databases } = createServerClient();

    // First, find the owner by mobile number
    const owners = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.OWNER_DETAILS,
      [Query.equal('mobile', cleanMobile)]
    );

    if (owners.documents.length === 0) {
      return NextResponse.json({
        success: true,
        owner: null,
        properties: [],
        message: 'No owner found with this mobile number',
      });
    }

    const owner = owners.documents[0];
    console.log('[API] Found owner:', owner.$id, owner.customer_name);

    // Now find all properties for this owner
    const properties = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_LISTINGS,
      [
        Query.equal('owner_id', owner.$id),
        Query.orderDesc('$createdAt'),
        Query.limit(100)
      ]
    );

    console.log('[API] Found', properties.documents.length, 'properties');

    // Format the response
    const formattedProperties = properties.documents.map(prop => ({
      id: prop.$id,
      property_id: prop.property_id,
      title: prop.title,
      category: prop.category,
      property_type: prop.category_type,
      transaction_type: prop.transaction_type,
      template_id: prop.template_id,
      price: prop.sale_price || prop.rent_price || prop.lease_price,
      area: prop.area,
      pincode: prop.pincode,
      bedrooms: prop.bedrooms,
      super_built_up_area: prop.super_built_up_area,
      total_site_area: prop.total_site_area,
      approval_status: prop.approval_status,
      listing_status: prop.listing_status,
      slug: prop.slug,
      photos: prop.photos ? prop.photos.split(', ') : [],
      created_at: prop.$createdAt,
      updated_at: prop.$updatedAt,
    }));

    return NextResponse.json({
      success: true,
      owner: {
        id: owner.$id,
        name: owner.customer_name,
        mobile: owner.mobile,
        email: owner.email_id,
        customer_type: owner.customer_type,
        pincode: owner.pincode,
        full_address: owner.full_address,
        short_description: owner.short_description,
      },
      properties: formattedProperties,
      total: properties.documents.length,
    });
  } catch (error: any) {
    console.error('[API] Search Properties Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to search properties',
        details: error.message,
      },
      { status: 500 }
    );
  }
}
