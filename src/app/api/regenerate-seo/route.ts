import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS } from '@/lib/appwrite';
import { requireAdminAuth } from '@/lib/security';

export async function POST(request: NextRequest) {
  const authError = requireAdminAuth(request);
  if (authError) return authError;

  try {
    const { propertyId } = await request.json();

    if (!propertyId) {
      return NextResponse.json(
        { success: false, error: 'Property ID is required' },
        { status: 400 }
      );
    }

    const { databases } = createServerClient();

    // Get the property
    const property = await databases.getDocument(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_LISTINGS,
      propertyId
    );

    // Prepare data for AI generation
    const seoPropertyData = {
      category: property.category,
      category_type: property.category_type,
      transaction_type: property.transaction_type,
      title: property.title,
      description: property.description,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      city: property.city,
      super_built_up_area: property.super_built_up_area,
      total_site_area: property.total_site_area,
      carpet_area: property.carpet_area,
      sale_price: property.sale_price,
      rent_price: property.rent_price,
      lease_price: property.lease_price,
      usps: property.usps,
      car_parking_number: property.car_parking_number,
      gated_community: property.gated_community,
    };

    // Generate meta_title
    const metaTitleResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        propertyData: seoPropertyData,
        type: 'meta_title',
      }),
    });
    const metaTitleData = await metaTitleResponse.json();
    const metaTitle = metaTitleData.success ? metaTitleData.content : property.title;

    // Generate meta_description
    const metaDescResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        propertyData: seoPropertyData,
        type: 'meta_description',
      }),
    });
    const metaDescData = await metaDescResponse.json();
    const metaDescription = metaDescData.success ? metaDescData.content : property.description;

    // Generate slug
    const slugResponse = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        propertyData: seoPropertyData,
        type: 'slug',
      }),
    });
    const slugData = await slugResponse.json();
    const seoSlug = slugData.success ? slugData.content : property.slug || propertyId;

    // Get first photo
    const photos = property.photos ? property.photos.split(/,\s*/).filter((p: string) => p.trim()) : [];
    const ogImage = photos[0] || '';

    // Create SEO document
    const seoDocument = {
      slug: seoSlug,
      meta_title: metaTitle,
      meta_description: metaDescription,
      meta_keywords: property.usps?.slice(0, 10).join(', ') || '',
      og_image: ogImage,
      canonical_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.perealtors.com'}/properties/${seoSlug}`,
    };

    // Try to create or update SEO document
    try {
      // Try to get existing SEO document
      await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_SEO,
        propertyId
      );
      
      // If exists, update it
      await databases.updateDocument(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_SEO,
        propertyId,
        seoDocument
      );
      
      return NextResponse.json({
        success: true,
        message: 'SEO data updated successfully',
        seoData: seoDocument,
      });
    } catch (error: any) {
      // If doesn't exist, create it
      if (error.code === 404) {
        await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_SEO,
          propertyId,
          seoDocument
        );
        
        return NextResponse.json({
          success: true,
          message: 'SEO data created successfully',
          seoData: seoDocument,
        });
      }
      throw error;
    }
  } catch (error: any) {
    console.error('[API] Regenerate SEO Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to regenerate SEO. Please try again.',
      },
      { status: 500 }
    );
  }
}
