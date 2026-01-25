import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite';
import { formatIndianNumber } from '@/lib/utils';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    if (!slug) {
      return NextResponse.json(
        { success: false, error: 'Slug is required' },
        { status: 400 }
      );
    }

    const { databases } = createServerClient();

    const properties = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_LISTINGS,
      [Query.equal('slug', slug), Query.limit(1)]
    );

    if (properties.documents.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    const prop = properties.documents[0];

    let owner = null;
    if (prop.owner_id) {
      try {
        const ownerDoc = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          prop.owner_id
        );
        owner = {
          name: ownerDoc.customer_name || 'PE Realtors',
          role: 'Certified Property Advisors',
          initials: 'PE',
          phone: ownerDoc.mobile || '+91 6364003399',
          email: ownerDoc.email_id || 'pe@perealtors.com',
        };
      } catch (ownerError) {
        console.error('[API] Error fetching owner:', ownerError);
        owner = {
          name: 'PE Realtors',
          role: 'Certified Property Advisors',
          initials: 'PE',
          phone: '+91 6364003399',
          email: 'pe@perealtors.com',
        };
      }
    }

    const price = prop.sale_price 
      ? `₹${formatIndianNumber(prop.sale_price)}`
      : prop.rent_price 
      ? `₹${formatIndianNumber(prop.rent_price)} /- per month`
      : prop.lease_price
      ? `₹${formatIndianNumber(prop.lease_price)}`
      : 'Price on request';

    const photos = prop.photos ? prop.photos.split(', ').filter((p: string) => p.trim()) : [];
    const media = photos.map((photo: string, index: number) => ({
      type: 'image' as const,
      url: photo,
      alt: `${prop.title || 'Property'} - Image ${index + 1}`,
    }));

    if (prop.youtube_link) {
      const youtubeId = prop.youtube_link.includes('youtube.com/watch?v=')
        ? prop.youtube_link.split('v=')[1]?.split('&')[0]
        : prop.youtube_link.includes('youtu.be/')
        ? prop.youtube_link.split('youtu.be/')[1]?.split('?')[0]
        : null;
      
      if (youtubeId) {
        media.unshift({
          type: 'video' as const,
          url: youtubeId,
          alt: `${prop.title || 'Property'} - Video tour`,
        });
      }
    }

    const extendedSpecs = [
      prop.car_parking_number ? { label: 'Car Parking', value: prop.car_parking_number.toString() } : null,
      prop.door_facing ? { label: 'Door', value: prop.door_facing.charAt(0).toUpperCase() + prop.door_facing.slice(1) } : null,
      prop.property_floor ? { 
        label: 'Floor', 
        value: `${prop.property_floor}${prop.total_floors ? ` of ${prop.total_floors}` : ''}` 
      } : null,
      prop.lift ? { label: 'Lift', value: 'Yes' } : null,
      prop.uds_sqft ? { label: 'UDS', value: `${prop.uds_sqft} sq ft` } : null,
      prop.property_age ? { label: 'Age', value: prop.property_age } : null,
      prop.flooring ? { label: 'Flooring', value: prop.flooring } : null,
    ].filter(Boolean);

    const usps = prop.usps ? prop.usps.split(', ').filter((u: string) => u.trim()) : [];
    const amenities = prop.amenities ? prop.amenities.split(', ').filter((a: string) => a.trim()) : [];

    const mapEmbedUrl = prop.google_location 
      ? `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9276826213606!2d77.63853257512062!3d12.976698315454058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae140cf36dc4bf%3A0x6d1bd1e2e7c318e!2s100%20Feet%20Rd%2C%20HAL%202nd%20Stage%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038!5e0!3m2!1sen!2sin!4v1730400000000!5m2!1sen!2sin`
      : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9276826213606!2d77.63853257512062!3d12.976698315454058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae140cf36dc4bf%3A0x6d1bd1e2e7c318e!2s100%20Feet%20Rd%2C%20HAL%202nd%20Stage%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038!5e0!3m2!1sen!2sin!4v1730400000000!5m2!1sen!2sin';

    const formattedProperty = {
      id: prop.$id,
      slug: prop.slug || prop.$id,
      title: prop.title || 'Untitled Property',
      category: prop.category ? prop.category.charAt(0).toUpperCase() + prop.category.slice(1) : 'Residential',
      type: prop.category_type ? prop.category_type.split('_').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Apartment',
      price,
      description: prop.description || '',
      features: amenities,
      media: media.length > 0 ? media : [{
        type: 'image' as const,
        url: '/residential.svg',
        alt: 'Property image',
      }],
      location: {
        address: prop.short_address || prop.address_for_frontend || prop.area || '',
        city: prop.city || 'Bengaluru',
        state: prop.state || 'Karnataka',
        pincode: prop.pincode || '',
      },
      specs: {
        bedrooms: prop.bedrooms || 0,
        bathrooms: prop.bathrooms || 0,
        area: prop.super_built_up_area 
          ? `${prop.super_built_up_area.toLocaleString('en-IN')} sq ft`
          : prop.total_site_area
          ? `${prop.total_site_area.toLocaleString('en-IN')} sq ft`
          : 'N/A',
        yearBuilt: prop.property_age || 'N/A',
      },
      mapEmbedUrl,
      agent: owner || {
        name: 'PE Realtors',
        role: 'Certified Property Advisors',
        initials: 'PE',
        phone: '+91 6364003399',
        email: 'pe@perealtors.com',
      },
      uniqueSellingPropositions: usps,
      extendedSpecs,
      amenities,
      documentStatus: [
        prop.title_legal ? { label: 'Title', value: prop.title_legal } : null,
        prop.other_title ? { label: 'Ownership', value: prop.other_title } : null,
        prop.existing_loan !== undefined ? { label: 'Loan', value: prop.existing_loan ? 'Existing Loan' : 'No Existing Loan' } : null,
      ].filter(Boolean),
      rentalYield: prop.rent_yielding ? `₹${prop.rent_yielding.toLocaleString('en-IN')} per month` : undefined,
      floorPlanImage: undefined,
      connectivity: prop.nearest_location ? [prop.nearest_location] : [],
      connectivityPhotos: (prop.connectivity_photo && typeof prop.connectivity_photo === 'string' && prop.connectivity_photo.trim() !== '')
        ? prop.connectivity_photo.split(/,\s*/).filter((p: string) => p.trim())
        : [],
      loanAvailability: prop.existing_loan ? 'No' : 'Yes',
      marketedBy: 'PE Realtors',
      serviceChargesNote: 'Service charges applicable',
    };

    return NextResponse.json({
      success: true,
      property: formattedProperty,
    });
  } catch (error: any) {
    console.error('[API] Get Property Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch property',
        details: error.message,
      },
      { status: 500 }
    );
  }
}

