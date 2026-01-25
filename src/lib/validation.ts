import { z } from 'zod';

/**
 * Input validation schemas using Zod
 * Provides type-safe validation for all API inputs
 */

// Common validators
const phoneRegex = /^[6-9]\d{9}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const pincodeRegex = /^\d{5,10}$/;
const otpRegex = /^\d{6}$/;

// OTP Verification Request
export const VerifyOTPSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .transform(v => v.trim()),

  mobile: z
    .string()
    .min(10, 'Mobile number must be valid')
    .max(12, 'Mobile number must be valid')
    .regex(phoneRegex, 'Invalid mobile number format')
    .transform(v => v.replace(/\D/g, '')),

  email: z
    .string()
    .optional()
    .refine(
      v => !v || v.length === 0 || emailRegex.test(v),
      'Invalid email address'
    )
    .transform(v => v?.trim() || undefined),

  shortDescription: z
    .string()
    .min(5, 'Description must be at least 5 characters')
    .max(500, 'Description must not exceed 500 characters')
    .transform(v => v.trim()),

  fullAddress: z
    .string()
    .min(5, 'Address must be at least 5 characters')
    .max(500, 'Address must not exceed 500 characters')
    .transform(v => v.trim()),

  pincode: z
    .string()
    .regex(pincodeRegex, 'Invalid pincode format')
    .transform(v => v.trim()),

  googleLocation: z
    .string()
    .max(500, 'Location must not exceed 500 characters')
    .optional()
    .transform(v => v?.trim() || undefined),

  otp: z
    .string()
    .regex(otpRegex, 'OTP must be exactly 6 digits'),

  reqId: z
    .string()
    .min(1, 'Request ID is required')
    .max(100, 'Request ID is invalid'),

  userType: z
    .enum(['owner', 'seeker', 'services'])
    .refine(
      v => ['owner', 'seeker', 'services'].includes(v),
      { message: 'Invalid user type. Must be owner, seeker, or services' }
    ),
});

export type VerifyOTPInput = z.infer<typeof VerifyOTPSchema>;

// OTP Send Request
export const SendOTPSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .transform(v => v.trim()),

  mobile: z
    .string()
    .min(10, 'Mobile number must be valid')
    .max(15, 'Mobile number must be valid')
    .transform(v => v.replace(/\D/g, '')),

  email: z
    .string()
    .optional()
    .refine(
      v => !v || v.length === 0 || emailRegex.test(v),
      'Invalid email address'
    )
    .transform(v => v?.trim() || undefined),
});

export type SendOTPInput = z.infer<typeof SendOTPSchema>;

// Login Request
export const LoginSchema = z.object({
  mobile: z
    .string()
    .regex(phoneRegex, 'Invalid mobile number format')
    .transform(v => v.replace(/\D/g, '')),

  verified: z
    .boolean()
    .refine(v => v === true, 'Phone must be verified before login'),
});

export type LoginInput = z.infer<typeof LoginSchema>;

// Submit Property Request
export const SubmitPropertySchema = z.object({
  ownerId: z
    .string()
    .min(1, 'Owner ID is required')
    .max(100, 'Invalid owner ID'),

  category: z
    .enum(['residential', 'commercial', 'land']),

  propertyType: z
    .string()
    .min(1, 'Property type is required')
    .max(50, 'Property type is invalid'),

  transactionType: z
    .enum(['sale', 'rent', 'lease']),

  bedrooms: z
    .number()
    .int()
    .min(0, 'Bedrooms must be non-negative')
    .max(20, 'Bedrooms value is too high')
    .optional(),

  bathrooms: z
    .number()
    .int()
    .min(0, 'Bathrooms must be non-negative')
    .max(20, 'Bathrooms value is too high')
    .optional(),

  area: z
    .string()
    .min(1, 'Area is required')
    .max(100, 'Area is invalid'),

  price: z
    .number()
    .positive('Price must be positive')
    .max(10000000000, 'Price is too high')
    .optional(),

  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(2000, 'Description must not exceed 2000 characters')
    .transform(v => v.trim())
    .optional(),

  city: z
    .string()
    .min(2, 'City is required')
    .max(100, 'City name is too long')
    .transform(v => v.trim()),

  state: z
    .string()
    .min(2, 'State is required')
    .max(100, 'State name is too long')
    .transform(v => v.trim()),

  latitude: z
    .number()
    .min(-90, 'Invalid latitude')
    .max(90, 'Invalid latitude')
    .optional(),

  longitude: z
    .number()
    .min(-180, 'Invalid longitude')
    .max(180, 'Invalid longitude')
    .optional(),
});

export type SubmitPropertyInput = z.infer<typeof SubmitPropertySchema>;

// Service Seeker Request
export const ServiceSeekerSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .transform(v => v.trim()),

  mobile: z
    .string()
    .min(10, 'Mobile number must be valid')
    .max(15, 'Mobile number must be valid')
    .transform(v => v.replace(/\D/g, '')),

  email: z
    .string()
    .optional()
    .refine(
      v => !v || v.length === 0 || emailRegex.test(v),
      'Invalid email address'
    )
    .transform(v => v?.trim() || undefined),

  serviceType: z
    .string()
    .min(2, 'Service type is required')
    .max(100, 'Service type is too long')
    .transform(v => v.trim()),

  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must not exceed 1000 characters')
    .transform(v => v.trim()),

  pincode: z
    .string()
    .regex(pincodeRegex, 'Invalid pincode format')
    .optional(),
});

export type ServiceSeekerInput = z.infer<typeof ServiceSeekerSchema>;

// Verify OTP Quick (simplified OTP verification)
export const VerifyOTPQuickSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .transform(v => v.trim()),

  mobile: z
    .string()
    .min(10, 'Mobile number must be valid')
    .max(15, 'Mobile number must be valid')
    .transform(v => v.replace(/\D/g, '')),

  email: z
    .string()
    .email('Invalid email address')
    .transform(v => v.trim()),

  otp: z
    .string()
    .regex(/^\d{6}$/, 'OTP must be exactly 6 digits')
    .optional(),

  reqId: z
    .string()
    .min(1, 'Request ID is required')
    .max(100, 'Request ID is invalid'),
});

export type VerifyOTPQuickInput = z.infer<typeof VerifyOTPQuickSchema>;

// Enhanced Service Seeker Schema
export const ServiceSeekerFullSchema = z.object({
  name: z
    .string()
    .min(3, 'Name must be at least 3 characters')
    .max(100, 'Name must not exceed 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name can only contain letters, spaces, hyphens, and apostrophes')
    .transform(v => v.trim()),

  mobile_number: z
    .string()
    .min(10, 'Mobile number must be valid')
    .max(15, 'Mobile number must be valid')
    .transform(v => v.replace(/\D/g, '')),

  email: z
    .string()
    .optional()
    .refine(
      v => !v || v.length === 0 || emailRegex.test(v),
      'Invalid email address'
    )
    .transform(v => v?.trim() || undefined),

  selected_service: z
    .enum([
      'looking_to_buy',
      'looking_to_rent',
      'legal_service',
      'property_management',
      'nri_services',
      'consultation',
      'documentation_services',
      'property_to_sell',
      'property_to_rent',
    ]),

  requirement_description: z
    .string()
    .min(5, 'Description must be at least 5 characters')
    .max(1000, 'Description must not exceed 1000 characters')
    .optional()
    .transform(v => v?.trim() || undefined),

  property_description: z
    .string()
    .optional()
    .refine(
      v => !v || v.trim().length > 0,
      'Property description cannot be empty'
    )
    .transform(v => v?.trim() || undefined),

  property_address: z
    .string()
    .optional()
    .refine(
      v => !v || v.trim().length >= 5,
      'Address must be at least 5 characters'
    )
    .transform(v => v?.trim() || undefined),

  property_photos: z
    .union([
      z.array(z.string().url('Invalid photo URL')).optional(),
      z.string().optional(),
    ])
    .optional(),

  otp_code: z
    .string()
    .optional(),

  otp_verified: z
    .boolean(),
}).refine(
  (data) => {
    // If service is property-related, require property details
    if (['property_to_sell', 'property_to_rent'].includes(data.selected_service)) {
      return !!(data.property_description?.trim() && data.property_address?.trim());
    }
    // Otherwise require requirement description
    if (!['property_to_sell', 'property_to_rent'].includes(data.selected_service)) {
      return !!(data.requirement_description?.trim());
    }
    return true;
  },
  {
    message: 'Invalid input: property details or requirement description required based on service type',
  }
);

export type ServiceSeekerFullInput = z.infer<typeof ServiceSeekerFullSchema>;

// Reusable validation error handler
export function handleValidationError(error: z.ZodError) {
  const formattedErrors: Record<string, string> = {};
  
  error.issues.forEach(issue => {
    const path = issue.path.join('.');
    formattedErrors[path] = issue.message;
  });
  
  return formattedErrors;
}

// Safe parsing wrapper
export async function validateInput<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): Promise<{ success: true; data: T } | { success: false; errors: Record<string, string> }> {
  try {
    const validatedData = await schema.parseAsync(data);
    return { success: true, data: validatedData };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: handleValidationError(error) };
    }
    throw error;
  }
}
