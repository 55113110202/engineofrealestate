import { NextRequest, NextResponse } from 'next/server';

const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY?.trim() || '';

export async function POST(request: NextRequest) {
  try {
    const { propertyData, type } = await request.json();

    if (!propertyData) {
      return NextResponse.json(
        { success: false, error: 'Property data is required' },
        { status: 400 }
      );
    }

    let prompt = '';

    if (type === 'meta_title') {
      prompt = `Generate an SEO-optimized meta title (max 60 characters) for this property listing:

Property Type: ${propertyData.category} - ${propertyData.propertyType}
Transaction: ${propertyData.transactionType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Location: ${propertyData.area || 'N/A'}, ${propertyData.city || 'N/A'}
Area: ${propertyData.super_built_up_area || propertyData.total_site_area || 'N/A'} sqft

Format: "[Bedrooms] for [Transaction] in [Location]"
Example: "3BHK Flat for Sale in Koramangala, Bangalore"
Example: "2000 sqft Commercial Shop for Rent in Jayanagar"

Return ONLY the meta title text, no quotes, no formatting. Keep it under 60 characters.`;
    } else if (type === 'meta_description') {
      prompt = `Generate an SEO-optimized meta description (max 160 characters) for this property:

Property Type: ${propertyData.category} - ${propertyData.propertyType}
Transaction: ${propertyData.transactionType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Bathrooms: ${propertyData.bathrooms || 'N/A'}
Area: ${propertyData.super_built_up_area || propertyData.carpet_area || propertyData.total_site_area || 'N/A'} sqft
Location: ${propertyData.area || 'N/A'}, ${propertyData.city || 'N/A'}
Price: ${propertyData.sale_price || propertyData.rent_price || propertyData.lease_price || 'N/A'}
Key Features: ${propertyData.usps?.slice(0, 3).join(', ') || 'N/A'}
Parking: ${propertyData.car_parking_number || 'N/A'}
${propertyData.gated_community === 'Yes' ? 'Gated Community' : ''}

Write a compelling description that includes key specs and location. Keep it under 160 characters.
Return ONLY the description text, no quotes, no formatting.`;
    } else if (type === 'slug') {
      const slugBase = `${propertyData.bedrooms || ''}${propertyData.bedrooms ? 'bhk' : ''}${propertyData.propertyType || 'property'}-${propertyData.transactionType || 'sale'}-${propertyData.area || 'location'}`.toLowerCase();
      const slug = slugBase
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .substring(0, 80);
      
      return NextResponse.json({
        success: true,
        content: slug,
      });
    } else if (type === 'usps') {
      prompt = `You are an Indian real estate expert. Generate 20 unique selling points (USPs) for this property in Indian real estate style:

Property Type: ${propertyData.category} - ${propertyData.propertyType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Bathrooms: ${propertyData.bathrooms || 'N/A'}
Balconies: ${propertyData.balconies || 'N/A'}
Area: ${propertyData.super_built_up_area || propertyData.carpet_area || propertyData.total_site_area || 'N/A'} sqft
Facing: ${propertyData.door_facing || propertyData.plot_facing || 'N/A'}
Furnishing: ${propertyData.furnishing || 'N/A'}
Flooring: ${propertyData.flooring || 'N/A'}
Floor: ${propertyData.property_floor || 'N/A'}${propertyData.total_floors ? ` of ${propertyData.total_floors}` : ''}
Property Age: ${propertyData.property_age || 'N/A'}
Lift: ${propertyData.lift || 'N/A'}
Modular Kitchen: ${propertyData.modular_kitchen || 'N/A'}
Pooja Room: ${propertyData.pooja_room || 'N/A'}
Gated Community: ${propertyData.gated_community || 'N/A'}
Parking: ${propertyData.car_parking_number || 'N/A'}
Location: ${propertyData.area || 'N/A'}
Amenities: ${propertyData.amenities?.join(', ') || 'N/A'}

Generate exactly 20 USPs in Indian real estate style. Use phrases like:
- "Vaasthu Compliant"
- "East Facing" / "North Facing" / "Corner Plot"
- "Main Road Access"
- "Semi-Furnished" / "Fully Furnished"
- "Modular Kitchen"
- "Granite Flooring" / "Vitrified Tiles"
- "Spacious Living Room"
- "Pooja Room"
- "Covered Car Parking"
- "Gated Community"
- "24x7 Water Supply"
- "Borewell + Cauvery Connection"
- "Solar Water Heater"
- "Rainwater Harvesting"
- "Ready to Move"
- "Teakwood Doors"
- "CCTV Surveillance"
- "Near Schools/Markets"
- "Clear Title"
- "Loan Approved Property"

IMPORTANT: Base USPs ONLY on the property data provided above. Return ONLY a comma-separated list, no numbering, no asterisks, no formatting.`;
    } else if (type === 'title') {
      prompt = `You are writing for an Indian real estate website. Generate a catchy property listing title (max 60 characters) based ONLY on this data:
Property Type: ${propertyData.category} - ${propertyData.propertyType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Location: ${propertyData.area || 'N/A'}
Facing: ${propertyData.door_facing || propertyData.plot_facing || 'N/A'}
${propertyData.gated_community === 'Yes' ? `Gated Community: ${propertyData.project_name || 'Yes'}` : ''}

DO NOT mention price. Use Indian English. Return ONLY the title text, no asterisks, no formatting, no quotes.`;
    } else if (type === 'description') {
      prompt = `You are writing for an Indian real estate website. Generate a complete, well-written property description (approximately 800-1200 characters) based STRICTLY on this data:

PROPERTY DETAILS:
Property Type: ${propertyData.category} - ${propertyData.propertyType}
Transaction: ${propertyData.transactionType}
Bedrooms: ${propertyData.bedrooms || 'N/A'}
Bathrooms: ${propertyData.bathrooms || 'N/A'}
Balconies: ${propertyData.balconies || 'N/A'}
Area: ${propertyData.super_built_up_area || propertyData.carpet_area || propertyData.total_site_area || 'N/A'} sqft
Floor: ${propertyData.property_floor || 'N/A'}${propertyData.total_floors ? ` of ${propertyData.total_floors}` : ''}
Property Age: ${propertyData.property_age || 'N/A'}
Facing: ${propertyData.door_facing || propertyData.plot_facing || propertyData.site_facing || 'N/A'}
Furnishing: ${propertyData.furnishing || 'N/A'}
Flooring: ${propertyData.flooring || 'N/A'}
Parking: ${propertyData.car_parking_number || 'N/A'}

FEATURES:
${propertyData.lift === 'Yes' ? '- Lift available\n' : ''}${propertyData.modular_kitchen === 'Yes' ? '- Modular kitchen\n' : ''}${propertyData.pooja_room === 'Yes' ? '- Pooja room\n' : ''}${propertyData.gated_community === 'Yes' ? `- Gated community${propertyData.project_name ? `: ${propertyData.project_name}` : ''}\n` : ''}
LOCATION:
Area: ${propertyData.area || 'N/A'}
Nearest Location: ${propertyData.nearest_location || 'N/A'}

AMENITIES:
${propertyData.amenities?.join(', ') || 'N/A'}

USPs (Unique Selling Points):
${propertyData.usps?.join(', ') || 'N/A'}

IMPORTANT RULES:
- DO NOT mention price, sale amount, rent amount, or lease amount
- Use Indian English only
- Write as ONE single paragraph with complete sentences
- ALWAYS end with a complete sentence - do not cut off mid-sentence
- Focus on property features, amenities, and specifications
- Only mention features that are provided in the data above
- Do NOT add features or amenities not listed
- Highlight the USPs naturally in the description
- Be professional and factual
- Write approximately 800-1200 characters with complete, well-formed sentences
- Return ONLY plain text, no asterisks, no bullet points, no formatting, no markdown`;
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid type. Use "title", "description", "usps", "meta_title", "meta_description", or "slug"' },
        { status: 400 }
      );
    }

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
        max_tokens: type === 'description' ? 1000 : 500,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('[Mistral] API Error:', errorData);
      throw new Error(errorData.message || 'Mistral API request failed');
    }

    const data = await response.json();
    let text = data.choices[0]?.message?.content?.trim() || '';

    // Remove asterisks and other markdown formatting
    text = text.replace(/\*\*/g, '').replace(/\*/g, '').replace(/#{1,6}\s/g, '');
    
    // Smart truncation for description - cut at sentence boundary, not mid-sentence
    if (type === 'description' && text.length > 1500) {
      // Find the last complete sentence before 1500 characters
      const maxLength = 1500;
      const originalLength = text.length;
      let truncateAt = maxLength;
      
      // Look for sentence endings (. ! ?) in the last 200 characters
      const searchStart = Math.max(0, maxLength - 200);
      const lastSentenceEnd = Math.max(
        text.lastIndexOf('. ', searchStart),
        text.lastIndexOf('! ', searchStart),
        text.lastIndexOf('? ', searchStart)
      );
      
      if (lastSentenceEnd > searchStart) {
        truncateAt = lastSentenceEnd + 1; // Include the period
      }
      
      text = text.substring(0, truncateAt).trim();
      // Only add ellipsis if we actually truncated
      if (truncateAt < originalLength) {
        text += '...';
      }
    }
    
    // Limit to 60 characters for meta_title
    if (type === 'meta_title' && text.length > 60) {
      text = text.substring(0, 60);
    }
    
    // Limit to 160 characters for meta_description
    if (type === 'meta_description' && text.length > 160) {
      text = text.substring(0, 157) + '...';
    }

    // For USPs, return as array
    if (type === 'usps') {
      const uspsArray = text
        .split(',')
        .map((usp: string) => usp.trim())
        .filter((usp: string) => usp.length > 0)
        .slice(0, 20);
      
      return NextResponse.json({
        success: true,
        content: uspsArray,
      });
    }

    return NextResponse.json({
      success: true,
      content: text,
    });
  } catch (error: any) {
    console.error('[API] Generate Content Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate content' },
      { status: 500 }
    );
  }
}
