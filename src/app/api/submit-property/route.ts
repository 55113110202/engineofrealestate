import { NextRequest, NextResponse } from 'next/server';
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite';
import { ID } from 'node-appwrite';
import { generateTemplateId } from '@/lib/fieldMapping';
import { sendSuccessSMS, LIST_PROPERTY_TEMPLATE_ID } from '@/lib/msg91';
import { sendPropertySubmissionEmail } from '@/lib/pica-email';
import { applyRateLimit } from '@/lib/security';

/**
 * Generate SEO-friendly slug for property
 * Format: {bedrooms}bhk-{propertyType}-for-{transactionType}-in-{area}-{city}
 * Example: 3bhk-flat-for-rent-in-indiranagar-bangalore
 */
function generateSEOFriendlySlug(
  category: string,
  propertyType: string,
  transactionType: string,
  propertyData: Record<string, any>,
  timestamp: number
): string {
  const parts: string[] = [];

  // Special handling for project category
  if (category.toLowerCase() === 'project') {
    // For projects, use project name or title
    if (propertyData.project_name) {
      const cleanProjectName = propertyData.project_name
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 40);
      if (cleanProjectName) {
        parts.push(cleanProjectName);
      }
    } else if (propertyData.title) {
      const cleanTitle = propertyData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 40);
      if (cleanTitle) {
        parts.push(cleanTitle);
      }
    } else {
      parts.push('project');
    }
  } else {
    // Add bedrooms (BHK) if available
    if (propertyData.bedrooms) {
      parts.push(`${propertyData.bedrooms}bhk`);
    }

    // Add property type (flat, house, shop, etc.)
    const typeMap: Record<string, string> = {
      'flat': 'flat',
      'house': 'house',
      'builderfloor': 'builder-floor',
      'site': 'site',
      'shop': 'shop',
      'showroom': 'showroom',
      'officespace': 'office-space',
      'space': 'commercial-space',
      'building': 'commercial-building',
      'industrialbuilding': 'industrial-building',
      'land': 'land',
      'business': 'business',
    };
    
    const cleanType = propertyType.toLowerCase().replace(/_/g, '-');
    parts.push(typeMap[cleanType] || cleanType);
  }

  // Add transaction type
  const transactionMap: Record<string, string> = {
    'rent': 'for-rent',
    'sale': 'for-sale',
    'lease': 'for-lease',
  };
  parts.push(transactionMap[transactionType.toLowerCase()] || `for-${transactionType.toLowerCase()}`);

  // Add location (area or city)
  if (propertyData.area) {
    const cleanArea = propertyData.area
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 30);
    if (cleanArea) {
      parts.push(`in-${cleanArea}`);
    }
  } else if (propertyData.city) {
    const cleanCity = propertyData.city
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 30);
    if (cleanCity) {
      parts.push(`in-${cleanCity}`);
    }
  }

  // Join parts and clean up
  let slug = parts.join('-')
    .replace(/[^a-z0-9-]/g, '') // Remove special characters
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
    .substring(0, 80); // Limit to 80 characters

  // If slug is too short or empty, add category and timestamp for uniqueness
  if (slug.length < 10) {
    slug = `${category}-${propertyType}-${timestamp}`.toLowerCase();
  } else {
    // Add short timestamp hash for uniqueness (last 6 digits)
    const shortHash = timestamp.toString().slice(-6);
    slug = `${slug}-${shortHash}`;
  }

  return slug;
}

/**
 * Generate SEO-friendly meta title from property data
 * Format: {Bedrooms}BHK {PropertyType} for {Transaction} in {Location} (max 60 chars)
 */
function generateMetaTitle(
  category: string,
  propertyType: string,
  transactionType: string,
  propertyData: Record<string, any>
): string {
  const parts: string[] = [];
  
  // Add bedrooms if available
  if (propertyData.bedrooms) {
    parts.push(`${propertyData.bedrooms}BHK`);
  }
  
  // Add property type
  const typeMap: Record<string, string> = {
    'flat': 'Flat',
    'house': 'House',
    'builderfloor': 'Builder Floor',
    'site': 'Site',
    'shop': 'Shop',
    'showroom': 'Showroom',
    'officespace': 'Office Space',
    'space': 'Commercial Space',
    'building': 'Commercial Building',
    'industrialbuilding': 'Industrial Building',
    'land': 'Land',
    'business': 'Business',
  };
  const cleanType = propertyType.toLowerCase().replace(/_/g, '');
  const displayType = typeMap[cleanType] || propertyType.charAt(0).toUpperCase() + propertyType.slice(1);
  parts.push(displayType);
  
  // Add transaction type
  const transactionText = transactionType === 'rent' ? 'for Rent' : transactionType === 'lease' ? 'for Lease' : 'for Sale';
  parts.push(transactionText);
  
  // Add location (prioritize area, then city)
  if (propertyData.area) {
    // Shorten area name if too long
    const areaName = propertyData.area.length > 15 
      ? propertyData.area.substring(0, 12) + '...'
      : propertyData.area;
    parts.push(`in ${areaName}`);
  } else if (propertyData.city) {
    parts.push(`in ${propertyData.city}`);
  }
  
  let title = parts.join(' ');
  
  // Limit to 60 characters (SEO best practice)
  if (title.length > 60) {
    // Try to shorten by removing location if needed
    if (propertyData.area || propertyData.city) {
      const withoutLocation = parts.slice(0, -1).join(' ');
      if (withoutLocation.length <= 60) {
        title = withoutLocation;
      } else {
        title = title.substring(0, 57) + '...';
      }
    } else {
      title = title.substring(0, 57) + '...';
    }
  }
  
  return title || 'Property for Sale/Rent';
}

/**
 * Generate SEO-friendly meta description from property data using AI first, then fallback
 * Format: Compelling description with key specs, location, and price (max 160 chars)
 */
async function generateMetaDescription(
  category: string,
  propertyType: string,
  transactionType: string,
  propertyData: Record<string, any>
): Promise<string> {
  // Try AI generation first using Mistral API
  const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY?.trim() || '';
  
  if (MISTRAL_API_KEY) {
    try {
      const prompt = `Generate an SEO-optimized meta description (max 160 characters) for this property:

Property Type: ${category} - ${propertyType}
Transaction: ${transactionType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Bathrooms: ${propertyData.bathrooms || 'N/A'}
Area: ${propertyData.super_built_up_area || propertyData.carpet_area || propertyData.total_site_area || 'N/A'} sqft
Location: ${propertyData.area || 'N/A'}, ${propertyData.city || 'N/A'}
Price: ${propertyData.sale_price || propertyData.rent_price || propertyData.lease_price || 'N/A'}
Key Features: ${propertyData.usps && Array.isArray(propertyData.usps) ? propertyData.usps.slice(0, 3).join(', ') : propertyData.usps || 'N/A'}
Parking: ${propertyData.car_parking_number || 'N/A'}
${propertyData.gated_community === 'Yes' || propertyData.gated_community === true ? 'Gated Community' : ''}

Write a compelling, natural-sounding description that includes key specs and location. Keep it under 160 characters.
Return ONLY the description text, no quotes, no formatting, no markdown.`;

      const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${MISTRAL_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'mistral-small-latest',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 200,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        let text = data.choices[0]?.message?.content?.trim() || '';
        
        // Remove markdown formatting
        text = text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/#{1,6}\s/g, '').replace(/"/g, '');
        
        // Limit to 160 characters
        if (text.length > 160) {
          text = text.substring(0, 157) + '...';
        }
        
        if (text && text.length > 20) {
          console.log('[API] AI-generated meta description:', text.substring(0, 50) + '...');
          return text;
        }
      }
    } catch (error: any) {
      console.log('[API] AI meta description generation failed, using fallback:', error.message);
      // Fall through to programmatic generation
    }
  }
  
  // Fallback to programmatic generation
  const parts: string[] = [];
  
  // Add bedrooms if available
  if (propertyData.bedrooms) {
    parts.push(`${propertyData.bedrooms}BHK`);
  }
  
  // Add property type
  const typeMap: Record<string, string> = {
    'flat': 'Flat',
    'house': 'House',
    'builderfloor': 'Builder Floor',
    'site': 'Site',
    'shop': 'Shop',
    'showroom': 'Showroom',
    'officespace': 'Office Space',
    'space': 'Commercial Space',
    'building': 'Commercial Building',
    'industrialbuilding': 'Industrial Building',
    'land': 'Land',
    'business': 'Business',
  };
  const cleanType = propertyType.toLowerCase().replace(/_/g, '');
  const displayType = typeMap[cleanType] || propertyType.charAt(0).toUpperCase() + propertyType.slice(1);
  parts.push(displayType);
  
  // Add transaction type
  const transactionText = transactionType === 'rent' ? 'for Rent' : transactionType === 'lease' ? 'for Lease' : 'for Sale';
  parts.push(transactionText);
  
  // Add location
  if (propertyData.area) {
    parts.push(`in ${propertyData.area}`);
  } else if (propertyData.city) {
    parts.push(`in ${propertyData.city}`);
  }
  
  // Add area if available
  if (propertyData.super_built_up_area) {
    parts.push(`${propertyData.super_built_up_area} sqft`);
  } else if (propertyData.total_site_area) {
    parts.push(`${propertyData.total_site_area} sqft`);
  } else if (propertyData.carpet_area) {
    parts.push(`${propertyData.carpet_area} sqft`);
  }
  
  // Add price
  if (propertyData.sale_price) {
    const priceInLakhs = Math.round(propertyData.sale_price / 100000);
    parts.push(`₹${priceInLakhs}L`);
  } else if (propertyData.rent_price) {
    const priceInThousands = Math.round(propertyData.rent_price / 1000);
    parts.push(`₹${priceInThousands}K/month`);
  } else if (propertyData.lease_price) {
    const priceInThousands = Math.round(propertyData.lease_price / 1000);
    parts.push(`₹${priceInThousands}K/month`);
  }
  
  // Add key features (parking, gated community, etc.)
  if (propertyData.car_parking_number) {
    parts.push(`${propertyData.car_parking_number} parking`);
  }
  if (propertyData.gated_community === 'Yes' || propertyData.gated_community === true) {
    parts.push('Gated Community');
  }
  
  let description = parts.join(', ');
  
  // Limit to 160 characters
  if (description.length > 160) {
    description = description.substring(0, 157) + '...';
  }
  
  return description || 'Property for sale/rent in prime location';
}

/**
 * Generate SEO-friendly meta keywords from property data
 * Format: Comma-separated keywords including location, type, features
 */
function generateMetaKeywords(
  category: string,
  propertyType: string,
  transactionType: string,
  propertyData: Record<string, any>
): string {
  const keywords: string[] = [];
  
  // Add bedrooms
  if (propertyData.bedrooms) {
    keywords.push(`${propertyData.bedrooms}BHK`, `${propertyData.bedrooms} BHK`);
  }
  
  // Add property type variations
  const typeVariations: Record<string, string[]> = {
    'flat': ['flat', 'apartment', 'residential flat'],
    'house': ['house', 'villa', 'independent house', 'residential house'],
    'builderfloor': ['builder floor', 'independent floor'],
    'site': ['plot', 'site', 'residential plot'],
    'shop': ['shop', 'retail shop', 'commercial shop'],
    'showroom': ['showroom', 'commercial showroom'],
    'officespace': ['office', 'office space', 'commercial office'],
    'space': ['commercial space', 'retail space'],
    'building': ['commercial building'],
    'land': ['land', 'plot', 'agricultural land'],
  };
  const cleanType = propertyType.toLowerCase().replace(/_/g, '');
  if (typeVariations[cleanType]) {
    keywords.push(...typeVariations[cleanType]);
  } else {
    keywords.push(propertyType.toLowerCase());
  }
  
  // Add transaction type
  keywords.push(transactionType === 'rent' ? 'rent' : transactionType === 'lease' ? 'lease' : 'sale');
  keywords.push(`property for ${transactionType}`);
  
  // Add location keywords
  if (propertyData.area) {
    keywords.push(propertyData.area.toLowerCase());
    keywords.push(`property in ${propertyData.area.toLowerCase()}`);
  }
  if (propertyData.city) {
    keywords.push(propertyData.city.toLowerCase());
    keywords.push(`property in ${propertyData.city.toLowerCase()}`);
  }
  if (propertyData.state) {
    keywords.push(propertyData.state.toLowerCase());
  }
  
  // Add category
  keywords.push(category.toLowerCase());
  
  // Add key features from USPs (first 5)
  if (propertyData.usps && Array.isArray(propertyData.usps)) {
    propertyData.usps.slice(0, 5).forEach((usp: string) => {
      const cleanUsp = usp.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
      if (cleanUsp && cleanUsp.length > 3 && cleanUsp.length < 30) {
        keywords.push(cleanUsp);
      }
    });
  }
  
  // Add amenities (first 3)
  if (propertyData.amenities && Array.isArray(propertyData.amenities)) {
    propertyData.amenities.slice(0, 3).forEach((amenity: string) => {
      const cleanAmenity = amenity.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
      if (cleanAmenity && cleanAmenity.length > 3 && cleanAmenity.length < 30) {
        keywords.push(cleanAmenity);
      }
    });
  }
  
  // Add specific features
  if (propertyData.car_parking_number) {
    keywords.push('parking', 'car parking');
  }
  if (propertyData.gated_community === 'Yes' || propertyData.gated_community === true) {
    keywords.push('gated community');
  }
  if (propertyData.lift === 'Yes' || propertyData.lift === true) {
    keywords.push('lift', 'elevator');
  }
  if (propertyData.furnishing) {
    keywords.push(propertyData.furnishing.toLowerCase());
  }
  
  // Remove duplicates and limit to 20 keywords
  const uniqueKeywords = [...new Set(keywords)].slice(0, 20);
  
  return uniqueKeywords.join(', ');
}

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'SUBMIT', 'submit-property');
  if (rateLimitError) return rateLimitError;

  try {
    let body;
    try {
      body = await request.json();
    } catch (parseError: any) {
      console.error('[API] Failed to parse request body:', parseError);
      return NextResponse.json(
        { success: false, error: 'Invalid JSON in request body', details: parseError.message },
        { status: 400 }
      );
    }

    const { ownerId, category, propertyType, transactionType, propertyData, associateId } = body;

    console.log('[API] Submitting property...');
    console.log('[API] Owner ID:', ownerId);
    console.log('[API] Associate ID:', associateId);
    console.log('[API] Category:', category, '| Type:', propertyType, '| Transaction:', transactionType);
    console.log('[API] Property data keys:', propertyData ? Object.keys(propertyData) : 'null');

    if (!ownerId || !category || !propertyType || !transactionType || !propertyData) {
      console.error('[API] Missing required fields:', {
        hasOwnerId: !!ownerId,
        hasCategory: !!category,
        hasPropertyType: !!propertyType,
        hasTransactionType: !!transactionType,
        hasPropertyData: !!propertyData,
      });
      return NextResponse.json(
        { success: false, error: 'Missing required fields', details: 'One or more required fields are missing' },
        { status: 400 }
      );
    }

    const { databases } = createServerClient();
    const templateId = generateTemplateId(category, propertyType, transactionType);

    // Generate unique property_id
    const timestamp = Date.now();
    const propertyId = `PROP${timestamp}`;
    
    // Generate SEO-friendly slug
    const slug = generateSEOFriendlySlug(category, propertyType, transactionType, propertyData, timestamp);

    // Prepare property document - All fields are optional in Appwrite
    const propertyDocument: any = {
      // Identity (required for our logic)
      owner_id: ownerId,
      property_id: propertyId,
      // Associate ID (if property is listed by associate)
      ...(associateId && { associate_id: associateId }),
      
      // Category & Type (lowercase for Appwrite enums)
      category: category.toLowerCase(),
      category_type: propertyType.toLowerCase(), // Changed from property_type to category_type
      transaction_type: transactionType.toLowerCase(),
      template_id: templateId, // Changed from front_template_id to template_id
      
      // Note: slug is NOT stored in PROPERTY_LISTINGS anymore
      // PROPERTY_SEO is the single source of truth for slug
      
      // Status fields
      approval_status: 'pending',
      listing_status: 'unlisted',
      certification_status: 'not_certified',
      live_status: 'not_live',
    };

    // Define field types based on actual Appwrite schema
    const integerFields = [
      'bathrooms', 'toilet', 'car_parking_number', 'total_floors',
      'super_built_up_area', 'uds_sqft', 'guntas', 'bedrooms', 'balconies',
      'sale_price', 'rent_price', 'lease_price', 'deposit', 'maintenance',
      'rent_yielding', 'carpet_area', 'site_width', 'site_breadth', 
      'total_site_area', 'north_side_sft', 'east_side_sft', 'south_side_sft', 
      'west_side_sft', 'units', 'property_number', 'property_floor'
    ];
    
    const doubleFields = ['acers', 'road_width'];
    
    const booleanFields = [
      'sale_price_negotiable', 'rent_price_negotiable', 'deposit_negoitable',
      'pooja_room', 'gated_community', 'duplex', 'modular_kitchen',
      'car_parking_available', 'is_odd_dimention', 'is_avaialble_immediately',
      'existing_loan', 'lift', 'road_hit', 'multiple_units' // lift, road_hit, and multiple_units are booleans
    ];
    
    const stringFields = [
      'flooring', 'door_facing', 'site_facing', 'plot_facing', 'property_age',
      'usps', 'amenities', 'owner_expectation', 'description', 'title', 'address', 
      'area', 'city', 'state', 'pincode', 'photos', 'project_name', 'project_type',
      'youtube_link', 'furnishing', 'construction_type', 'nearest_location',
      'title_legal', 'other_title', 'rent_terms', 'availability_date', 'google_location',
      'short_address', 'floor_plan'
    ];

    // Map form data to Appwrite fields with proper type conversion
    Object.keys(propertyData).forEach((key) => {
      const value = propertyData[key];

      // Skip undefined, null, or empty values
      if (value === undefined || value === null || value === '') {
        return;
      }

      // Handle arrays (tags, photos)
      if (Array.isArray(value)) {
        if (value.length > 0) {
          propertyDocument[key] = value.join(', ');
        }
        return;
      }

      // Handle integer fields
      if (integerFields.includes(key)) {
        const numValue = typeof value === 'number' ? value : Number(value);
        if (!isNaN(numValue)) {
          propertyDocument[key] = Math.floor(numValue);
        }
        return;
      }

      // Handle double fields
      if (doubleFields.includes(key)) {
        const numValue = typeof value === 'number' ? value : Number(value);
        if (!isNaN(numValue)) {
          propertyDocument[key] = parseFloat(numValue.toFixed(2));
        }
        return;
      }

      // Handle boolean fields
      if (booleanFields.includes(key)) {
        // Convert various truthy values to boolean
        if (typeof value === 'boolean') {
          propertyDocument[key] = value;
        } else if (typeof value === 'string') {
          const lowerValue = value.toLowerCase();
          propertyDocument[key] = lowerValue === 'true' || lowerValue === 'yes' || lowerValue === '1';
        } else {
          propertyDocument[key] = Boolean(value);
        }
        return;
      }

      // Handle facing fields - convert to lowercase and remove hyphens for Appwrite enum
      if (key === 'door_facing' || key === 'site_facing' || key === 'plot_facing') {
        propertyDocument[key] = String(value).toLowerCase().replace('-', '');
        return;
      }

      // Handle dropdown fields that need '+' removed - convert dropdown string to integer
      if (key === 'bathrooms' || key === 'bedrooms' || key === 'toilet' || key === 'car_parking_number' || key === 'total_floors' || key === 'balconies' || key === 'property_floor') {
        const strValue = String(value).replace('+', ''); // Remove '+' from '6+', '5+', '10+'
        const numValue = parseInt(strValue);
        if (!isNaN(numValue)) {
          propertyDocument[key] = numValue;
        }
        return;
      }

      // Handle string fields
      if (stringFields.includes(key) || typeof value === 'string') {
        propertyDocument[key] = String(value);
        return;
      }

      // Default: add as-is
      propertyDocument[key] = value;
    });

    // Extract private location data before creating property
    const privateLocationData = {
      google_location: propertyDocument.google_location || '',
      address: propertyDocument.address || '',
    };

    // Remove private fields from main property document
    delete propertyDocument.google_location;
    delete propertyDocument.address;

    console.log('[API] Creating property document...');
    console.log('[API] Document keys:', Object.keys(propertyDocument).join(', '));

    // Generate a unique ID for both documents
    const documentId = ID.unique();

    console.log('[API] Attempting to create property document with ID:', documentId);
    console.log('[API] Property document sample (first 5 keys):', Object.keys(propertyDocument).slice(0, 5));

    let newProperty;
    try {
      newProperty = await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_LISTINGS,
        documentId,
        propertyDocument
      );
      console.log('[API] Property created successfully:', newProperty.$id);
    } catch (createError: any) {
      console.error('[API] Failed to create property document:', createError);
      console.error('[API] Create error details:', {
        code: createError.code,
        type: createError.type,
        message: createError.message,
        response: createError.response,
      });
      throw createError; // Re-throw to be caught by outer catch
    }

    // Create private location document with same ID (admin only access)
    try {
      await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.PRIVATE_ADDRESS,
        documentId, // Use same ID as property
        privateLocationData
      );
      console.log('[API] Private location created successfully');
    } catch (locationError: any) {
      console.error('[API] Failed to create private location:', locationError.message);
      // Continue even if private location fails - property is already created
    }

    // Auto-generate ALL SEO fields for best SEO
    const metaTitle = generateMetaTitle(category, propertyType, transactionType, propertyData);
    const metaDescription = await generateMetaDescription(category, propertyType, transactionType, propertyData);
    const metaKeywords = generateMetaKeywords(category, propertyType, transactionType, propertyData);
    
    // Get first photo for OG image (best quality image)
    const photos = propertyData.photos ? (Array.isArray(propertyData.photos) ? propertyData.photos : propertyData.photos.split(/,\s*/).filter((p: string) => p.trim())) : [];
    const ogImage = photos.length > 0 ? photos[0] : '';
    
    // Generate canonical URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.perealtors.com';
    const canonicalUrl = `${baseUrl}/properties/${slug}`;
    
    // Create SEO document with ALL auto-generated SEO fields
    // PROPERTY_SEO is the SINGLE SOURCE OF TRUTH for slug and all SEO data
    try {
      // Create SEO document with same ID as property
      const seoDocument = {
        slug: slug, // Single source of truth for slug
        meta_title: metaTitle, // Auto-generated, max 60 chars
        meta_description: metaDescription, // Auto-generated, max 160 chars
        meta_keywords: metaKeywords, // Auto-generated, comma-separated
        og_image: ogImage, // First property photo
        canonical_url: canonicalUrl, // Auto-generated canonical URL
      };

      await databases.createDocument(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_SEO,
        documentId, // Use same ID as property
        seoDocument
      );
      console.log('[API] SEO document created successfully with slug:', slug);
      console.log('[API] SEO document data:', {
        slug: seoDocument.slug,
        meta_title: seoDocument.meta_title,
        meta_description: seoDocument.meta_description?.substring(0, 50) + '...',
        meta_keywords: seoDocument.meta_keywords?.substring(0, 50) + '...',
      });
    } catch (seoError: any) {
      console.error('[API] Failed to create SEO document:', seoError);
      console.error('[API] SEO Error details:', {
        code: seoError.code,
        type: seoError.type,
        message: seoError.message,
        slug: slug,
        documentId: documentId,
      });
      // Continue even if SEO creation fails - property is already created
      // But log this as it's critical for SEO
    }

    // Fetch owner details once for both SMS and email
    let ownerDoc = null;
    try {
      ownerDoc = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.OWNER_DETAILS,
        ownerId
      );
      console.log('[API] Owner document fetched:', {
        hasDoc: !!ownerDoc,
        hasMobile: !!(ownerDoc?.mobile),
        mobileNumber: ownerDoc?.mobile,
      });
    } catch (ownerError: any) {
      console.warn('[API] Could not fetch owner document:', ownerError.message);
    }

    // Send success SMS to owner
    try {
      if (ownerDoc && ownerDoc.mobile) {
        console.log('[API] Attempting to send success SMS to owner:', ownerId);
        const ownerPhone = ownerDoc.mobile.toString().replace(/\D/g, '');
        console.log('[API] Sending SMS to:', ownerPhone);
        // Use list-property specific template ID
        const smsResult = await sendSuccessSMS(ownerPhone, {
          name: ownerDoc.customer_name || ownerDoc.name || 'Customer',
          propertyId: propertyId,
        }, LIST_PROPERTY_TEMPLATE_ID);
        console.log('[API] SMS result:', smsResult);
        if (smsResult.success) {
          console.log('[API] Success SMS sent to owner');
        } else {
          console.error('[API] SMS sending failed:', smsResult.error);
        }
      } else {
        console.warn('[API] Owner document or mobile number not found for SMS');
      }
    } catch (smsError: any) {
      // Don't fail the request if SMS fails
      console.error('[API] Failed to send success SMS:', smsError.message);
      console.error('[API] SMS Error stack:', smsError.stack);
    }

    // Send email notification to pe@perealtors.com
    try {
      console.log('[API] Attempting to send property submission email');
      const emailResult = await sendPropertySubmissionEmail({
        ownerId: ownerId,
        ownerName: ownerDoc?.customer_name || ownerDoc?.name || undefined,
        ownerMobile: ownerDoc?.mobile || undefined,
        ownerEmail: ownerDoc?.email || undefined,
        category: category,
        propertyType: propertyType,
        transactionType: transactionType,
        propertyId: propertyId,
        slug: slug,
        associateId: associateId || undefined,
        propertyData: propertyData,
      });

      console.log('[API] Email result:', emailResult);
      if (emailResult.success) {
        console.log('[API] Property submission email sent successfully');
      } else {
        console.error('[API] Email sending failed:', emailResult.error);
      }
    } catch (emailError: any) {
      // Don't fail the request if email fails
      console.error('[API] Failed to send property submission email:', emailError.message);
      console.error('[API] Email Error stack:', emailError.stack);
    }

    return NextResponse.json({
      success: true,
      propertyId: newProperty.$id,
      slug: slug,
      message: 'Property submitted successfully',
    });
  } catch (error: any) {
    console.error('[API] Submit Property Error:', error);
    console.error('[API] Error details:', {
      code: error.code,
      type: error.type,
      message: error.message,
      response: error.response,
      stack: error.stack,
    });

    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit property. Please try again.',
      },
      { status: 500 }
    );
  }
}
