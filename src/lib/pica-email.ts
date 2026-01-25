/**
 * Send email via Gmail using Pica Passthrough API
 * This function sends property submission details to pe@perealtors.com
 */

const PICA_SECRET_KEY = process.env.PICA_SECRET_KEY?.trim() || '';
const PICA_GMAIL_CONNECTION_KEY = process.env.PICA_GMAIL_CONNECTION_KEY?.trim() || '';
const PICA_RECIPIENT_EMAIL = process.env.PICA_RECIPIENT_EMAIL?.trim() || 'mohands.blr@gmail.com';

// Action ID for Gmail send message - this is a standard Pica action ID
const PICA_ACTION_ID = 'conn_mod_def::F_JeJ_A_TKg::cc2kvVQQTiiIiLEDauy6zQ';

export interface PropertySubmissionData {
  ownerId: string;
  ownerName?: string;
  ownerMobile?: string;
  ownerEmail?: string;
  category: string;
  propertyType: string;
  transactionType: string;
  propertyId: string;
  slug: string;
  associateId?: string;
  propertyData: Record<string, any>;
}

export interface ServiceRequestData {
  documentId: string;
  name: string;
  mobile: string;
  email?: string;
  selectedService: string;
  requirementDescription?: string;
  propertyDescription?: string;
  propertyAddress?: string;
  propertyPhotos?: string | string[];
}

export interface SendEmailResponse {
  success: boolean;
  error?: string;
  emailId?: string;
}

/**
 * Base64url encode a string (for MIME email encoding)
 */
function base64UrlEncode(str: string): string {
  return Buffer.from(str, 'utf8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Format property submission data as a readable email body
 */
function formatPropertySubmissionEmail(data: PropertySubmissionData): string {
  const lines: string[] = [];

  lines.push('=== NEW PROPERTY SUBMISSION ===\n');

  // Owner Information
  lines.push('--- OWNER INFORMATION ---');
  lines.push(`Owner ID: ${data.ownerId}`);
  if (data.ownerName) lines.push(`Name: ${data.ownerName}`);
  if (data.ownerMobile) lines.push(`Mobile: ${data.ownerMobile}`);
  if (data.ownerEmail) lines.push(`Email: ${data.ownerEmail}`);
  if (data.associateId) lines.push(`Associate ID: ${data.associateId}`);
  lines.push('');

  // Property Information
  lines.push('--- PROPERTY INFORMATION ---');
  lines.push(`Property ID: ${data.propertyId}`);
  lines.push(`Slug: ${data.slug}`);
  lines.push(`Category: ${data.category}`);
  lines.push(`Property Type: ${data.propertyType}`);
  lines.push(`Transaction Type: ${data.transactionType}`);
  lines.push('');

  // Property Details
  lines.push('--- PROPERTY DETAILS ---');
  const propertyData = data.propertyData;

  // Group fields logically
  const addressFields = ['address', 'area', 'city', 'state', 'pincode', 'short_address', 'google_location'];
  const pricingFields = ['sale_price', 'rent_price', 'lease_price', 'deposit', 'maintenance', 'rent_yielding'];
  const propertyFields = ['title', 'description', 'bedrooms', 'bathrooms', 'balconies', 'carpet_area', 'super_built_up_area', 'total_floors', 'property_age', 'furnishing', 'construction_type'];
  const landFields = ['total_site_area', 'site_width', 'site_breadth', 'acers', 'guntas', 'uds_sqft', 'road_width', 'site_facing', 'plot_facing'];
  const amenitiesFields = ['amenities', 'usps', 'car_parking_available', 'car_parking_number', 'lift', 'gated_community', 'modular_kitchen', 'pooja_room'];
  const projectFields = ['project_name', 'project_type', 'units'];
  const otherFields = ['flooring', 'door_facing', 'nearest_location', 'availability_date', 'youtube_link', 'floor_plan'];

  // Address Section
  const hasAddress = addressFields.some(field => propertyData[field]);
  if (hasAddress) {
    lines.push('Address:');
    addressFields.forEach(field => {
      if (propertyData[field]) {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Pricing Section
  const hasPricing = pricingFields.some(field => propertyData[field]);
  if (hasPricing) {
    lines.push('Pricing:');
    pricingFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Property Details Section
  const hasProperty = propertyFields.some(field => propertyData[field]);
  if (hasProperty) {
    lines.push('Property Details:');
    propertyFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Land Details Section
  const hasLand = landFields.some(field => propertyData[field]);
  if (hasLand) {
    lines.push('Land Details:');
    landFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Amenities Section
  const hasAmenities = amenitiesFields.some(field => propertyData[field]);
  if (hasAmenities) {
    lines.push('Amenities & Features:');
    amenitiesFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Project Details Section
  const hasProject = projectFields.some(field => propertyData[field]);
  if (hasProject) {
    lines.push('Project Details:');
    projectFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // Other Fields
  const hasOther = otherFields.some(field => propertyData[field]);
  if (hasOther) {
    lines.push('Additional Information:');
    otherFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  // All other fields that weren't categorized
  const categorizedFields = new Set([
    ...addressFields, ...pricingFields, ...propertyFields, ...landFields,
    ...amenitiesFields, ...projectFields, ...otherFields
  ]);

  const remainingFields = Object.keys(propertyData).filter(key => !categorizedFields.has(key));
  if (remainingFields.length > 0) {
    lines.push('Other Fields:');
    remainingFields.forEach(field => {
      if (propertyData[field] !== undefined && propertyData[field] !== null && propertyData[field] !== '') {
        lines.push(`  ${field.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${propertyData[field]}`);
      }
    });
    lines.push('');
  }

  lines.push('--- END OF SUBMISSION ---');

  return lines.join('\n');
}

/**
 * Send property submission email via Pica Passthrough API
 */
export async function sendPropertySubmissionEmail(
  data: PropertySubmissionData
): Promise<SendEmailResponse> {
  try {
    // Validate environment variables
    if (!PICA_SECRET_KEY || PICA_SECRET_KEY.length === 0) {
      console.error('[Pica Email] PICA_SECRET_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_SECRET_KEY is not configured',
      };
    }

    if (!PICA_GMAIL_CONNECTION_KEY || PICA_GMAIL_CONNECTION_KEY.length === 0) {
      console.error('[Pica Email] PICA_GMAIL_CONNECTION_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_GMAIL_CONNECTION_KEY is not configured',
      };
    }

    // Format email body
    const emailBody = formatPropertySubmissionEmail(data);

    // Create MIME email
    const subject = `New Property Submission - ${data.propertyId} - ${data.category} ${data.propertyType} for ${data.transactionType}`;
    const mime = `To: ${PICA_RECIPIENT_EMAIL}\nSubject: ${subject}\nContent-Type: text/plain; charset=UTF-8\n\n${emailBody}`;

    // Base64url encode
    const raw = base64UrlEncode(mime);

    console.log('[Pica Email] Sending property submission email...');
    console.log('[Pica Email] Property ID:', data.propertyId);
    console.log('[Pica Email] Subject:', subject);

    // Send via Pica Passthrough API
    const response = await fetch('https://api.picaos.com/v1/passthrough/users/me/messages/send', {
      method: 'POST',
      headers: {
        'x-pica-secret': PICA_SECRET_KEY,
        'x-pica-connection-key': PICA_GMAIL_CONNECTION_KEY,
        'x-pica-action-id': PICA_ACTION_ID,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Pica Email] Failed to send email:', response.status, response.statusText);
      console.error('[Pica Email] Error response:', errorText);
      return {
        success: false,
        error: `Failed to send email: ${response.status} ${response.statusText}`,
      };
    }

    const result = await response.json();
    console.log('[Pica Email] Email sent successfully');
    console.log('[Pica Email] Email ID:', result.id);

    return {
      success: true,
      emailId: result.id,
    };
  } catch (error: any) {
    console.error('[Pica Email] Error sending email:', error);
    console.error('[Pica Email] Error stack:', error.stack);
    return {
      success: false,
      error: error.message || 'Failed to send email',
    };
  }
}

/**
 * Format service request data as a readable email body
 */
function formatServiceRequestEmail(data: ServiceRequestData): string {
  const lines: string[] = [];

  lines.push('=== NEW SERVICE REQUEST ===\n');

  // Customer Information
  lines.push('--- CUSTOMER INFORMATION ---');
  lines.push(`Document ID: ${data.documentId}`);
  lines.push(`Name: ${data.name}`);
  lines.push(`Mobile: ${data.mobile}`);
  if (data.email) lines.push(`Email: ${data.email}`);
  lines.push('');

  // Service Information
  lines.push('--- SERVICE REQUEST ---');
  const serviceLabels: Record<string, string> = {
    'looking_to_buy': 'Looking to Buy Property',
    'looking_to_rent': 'Looking to Rent Property',
    'legal_service': 'Legal Services',
    'property_management': 'Property Management',
    'nri_services': 'NRI Services',
    'consultation': 'Consultation',
    'documentation_services': 'Documentation Services',
    'property_to_sell': 'Property to Sell',
    'property_to_rent': 'Property to Rent',
  };
  const serviceLabel = serviceLabels[data.selectedService] || data.selectedService;
  lines.push(`Service Type: ${serviceLabel}`);
  lines.push('');

  // Requirement Description
  if (data.requirementDescription) {
    lines.push('--- REQUIREMENT DESCRIPTION ---');
    lines.push(data.requirementDescription);
    lines.push('');
  }

  // Property Details (for property_to_sell and property_to_rent)
  if (data.selectedService === 'property_to_sell' || data.selectedService === 'property_to_rent') {
    lines.push('--- PROPERTY DETAILS ---');
    if (data.propertyDescription) {
      lines.push('Description:');
      lines.push(data.propertyDescription);
      lines.push('');
    }
    if (data.propertyAddress) {
      lines.push('Address:');
      lines.push(data.propertyAddress);
      lines.push('');
    }
    if (data.propertyPhotos) {
      lines.push('Photos:');
      if (Array.isArray(data.propertyPhotos)) {
        lines.push(`Total photos: ${data.propertyPhotos.length}`);
        data.propertyPhotos.forEach((photo, index) => {
          lines.push(`  Photo ${index + 1}: ${photo}`);
        });
      } else {
        const photos = data.propertyPhotos.split(',').filter(p => p.trim());
        lines.push(`Total photos: ${photos.length}`);
        photos.forEach((photo, index) => {
          lines.push(`  Photo ${index + 1}: ${photo.trim()}`);
        });
      }
      lines.push('');
    }
  }

  lines.push('--- END OF REQUEST ---');

  return lines.join('\n');
}

/**
 * Send service request email via Pica Passthrough API
 */
export async function sendServiceRequestEmail(
  data: ServiceRequestData
): Promise<SendEmailResponse> {
  try {
    // Validate environment variables
    if (!PICA_SECRET_KEY || PICA_SECRET_KEY.length === 0) {
      console.error('[Pica Email] PICA_SECRET_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_SECRET_KEY is not configured',
      };
    }

    if (!PICA_GMAIL_CONNECTION_KEY || PICA_GMAIL_CONNECTION_KEY.length === 0) {
      console.error('[Pica Email] PICA_GMAIL_CONNECTION_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_GMAIL_CONNECTION_KEY is not configured',
      };
    }

    // Format email body
    const emailBody = formatServiceRequestEmail(data);

    // Create MIME email
    const serviceLabels: Record<string, string> = {
      'looking_to_buy': 'Looking to Buy',
      'looking_to_rent': 'Looking to Rent',
      'legal_service': 'Legal Services',
      'property_management': 'Property Management',
      'nri_services': 'NRI Services',
      'consultation': 'Consultation',
      'documentation_services': 'Documentation Services',
      'property_to_sell': 'Property to Sell',
      'property_to_rent': 'Property to Rent',
    };
    const serviceLabel = serviceLabels[data.selectedService] || data.selectedService;
    const subject = `New Service Request - ${serviceLabel} - ${data.name}`;
    const mime = `To: ${PICA_RECIPIENT_EMAIL}\nSubject: ${subject}\nContent-Type: text/plain; charset=UTF-8\n\n${emailBody}`;

    // Base64url encode
    const raw = base64UrlEncode(mime);

    console.log('[Pica Email] Sending service request email...');
    console.log('[Pica Email] Document ID:', data.documentId);
    console.log('[Pica Email] Service:', serviceLabel);
    console.log('[Pica Email] Subject:', subject);

    // Send via Pica Passthrough API
    const response = await fetch('https://api.picaos.com/v1/passthrough/users/me/messages/send', {
      method: 'POST',
      headers: {
        'x-pica-secret': PICA_SECRET_KEY,
        'x-pica-connection-key': PICA_GMAIL_CONNECTION_KEY,
        'x-pica-action-id': PICA_ACTION_ID,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Pica Email] Failed to send email:', response.status, response.statusText);
      console.error('[Pica Email] Error response:', errorText);
      return {
        success: false,
        error: `Failed to send email: ${response.status} ${response.statusText}`,
      };
    }

    const result = await response.json();
    console.log('[Pica Email] Email sent successfully');
    console.log('[Pica Email] Email ID:', result.id);

    return {
      success: true,
      emailId: result.id,
    };
  } catch (error: any) {
    console.error('[Pica Email] Error sending email:', error);
    console.error('[Pica Email] Error stack:', error.stack);
    return {
      success: false,
      error: error.message || 'Failed to send email',
    };
  }
}

export interface ContactInquiryData {
  name: string;
  mobile: string;
  propertyId?: string;
  propertyTitle?: string;
  propertySlug?: string;
}

/**
 * Format contact inquiry data as a readable email body
 */
function formatContactInquiryEmail(data: ContactInquiryData): string {
  const lines: string[] = [];

  lines.push('=== NEW CONTACT INQUIRY ===\n');

  // Contact Information
  lines.push('--- CONTACT INFORMATION ---');
  lines.push(`Name: ${data.name}`);
  lines.push(`Mobile: ${data.mobile}`);
  lines.push('');

  // Property Information (if available)
  if (data.propertyId || data.propertyTitle || data.propertySlug) {
    lines.push('--- PROPERTY OF INTEREST ---');
    if (data.propertyId) lines.push(`Property ID: ${data.propertyId}`);
    if (data.propertyTitle) lines.push(`Title: ${data.propertyTitle}`);
    if (data.propertySlug) {
      const propertyUrl = `https://www.perealtors.com/properties/${data.propertySlug}`;
      lines.push(`Property Link: ${propertyUrl}`);
    }
    lines.push('');
  }

  lines.push('--- END OF INQUIRY ---');

  return lines.join('\n');
}

/**
 * Send contact inquiry email via Pica Passthrough API
 */
export async function sendContactInquiryEmail(
  data: ContactInquiryData
): Promise<SendEmailResponse> {
  try {
    // Validate environment variables
    if (!PICA_SECRET_KEY || PICA_SECRET_KEY.length === 0) {
      console.error('[Pica Email] PICA_SECRET_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_SECRET_KEY is not configured',
      };
    }

    if (!PICA_GMAIL_CONNECTION_KEY || PICA_GMAIL_CONNECTION_KEY.length === 0) {
      console.error('[Pica Email] PICA_GMAIL_CONNECTION_KEY is missing or empty');
      return {
        success: false,
        error: 'PICA_GMAIL_CONNECTION_KEY is not configured',
      };
    }

    // Format email body
    const emailBody = formatContactInquiryEmail(data);

    // Create MIME email
    const subject = data.propertyId
      ? `Contact Inquiry - ${data.propertyId} - ${data.name}`
      : `Contact Inquiry - ${data.name}`;
    const mime = `To: ${PICA_RECIPIENT_EMAIL}\nSubject: ${subject}\nContent-Type: text/plain; charset=UTF-8\n\n${emailBody}`;

    // Base64url encode
    const raw = base64UrlEncode(mime);

    console.log('[Pica Email] Sending contact inquiry email...');
    console.log('[Pica Email] Name:', data.name);
    console.log('[Pica Email] Mobile:', data.mobile);
    if (data.propertyId) console.log('[Pica Email] Property ID:', data.propertyId);
    console.log('[Pica Email] Subject:', subject);

    // Send via Pica Passthrough API
    const response = await fetch('https://api.picaos.com/v1/passthrough/users/me/messages/send', {
      method: 'POST',
      headers: {
        'x-pica-secret': PICA_SECRET_KEY,
        'x-pica-connection-key': PICA_GMAIL_CONNECTION_KEY,
        'x-pica-action-id': PICA_ACTION_ID,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ raw }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[Pica Email] Failed to send email:', response.status, response.statusText);
      console.error('[Pica Email] Error response:', errorText);
      return {
        success: false,
        error: `Failed to send email: ${response.status} ${response.statusText}`,
      };
    }

    const result = await response.json();
    console.log('[Pica Email] Contact inquiry email sent successfully');
    console.log('[Pica Email] Email ID:', result.id);

    return {
      success: true,
      emailId: result.id,
    };
  } catch (error: any) {
    console.error('[Pica Email] Error sending contact inquiry email:', error);
    console.error('[Pica Email] Error stack:', error.stack);
    return {
      success: false,
      error: error.message || 'Failed to send email',
    };
  }
}
