import axios from 'axios';

// Read environment variables with better error handling
const AUTH_KEY = process.env.MSG91_AUTH_KEY?.trim() || '';
const TEMPLATE_ID = process.env.MSG91_TEMPLATE_ID?.trim() || '';
const SUCCESS_TEMPLATE_ID = process.env.MSG91_SUCCESS_TEMPLATE_ID?.trim() || '69256fc09a390e09cb1a8be3';
export const LIST_PROPERTY_TEMPLATE_ID = process.env.MSG91_LIST_PROPERTY_TEMPLATE_ID?.trim() || '692d7f401228f93cd473c836';
export const REACH_US_TEMPLATE_ID = process.env.MSG91_REACH_US_TEMPLATE_ID?.trim() || '69256fc09a390e09cb1a8be3';

// Log environment variable status (without exposing values)
if (typeof window === 'undefined') {
  // Server-side only logging
  console.log('[MSG91] Environment check:', {
    hasAuthKey: !!AUTH_KEY && AUTH_KEY.length > 0,
    authKeyLength: AUTH_KEY.length,
    hasTemplateId: !!TEMPLATE_ID && TEMPLATE_ID.length > 0,
    hasSuccessTemplateId: !!SUCCESS_TEMPLATE_ID && SUCCESS_TEMPLATE_ID.length > 0,
    successTemplateId: SUCCESS_TEMPLATE_ID,
    nodeEnv: process.env.NODE_ENV,
  });
}

export interface SendOTPResponse {
  success: boolean;
  requestId?: string;
  error?: string;
}

export interface VerifyOTPResponse {
  success: boolean;
  error?: string;
}

export async function sendOTP(phone: string): Promise<SendOTPResponse> {
  try {
    const cleanMobile = phone.replace(/\D/g, '');
    const formattedMobile = `+91${cleanMobile}`;

    console.log(`[MSG91] Sending OTP to ${formattedMobile}`);
    console.log(`[MSG91] Auth Key length: ${AUTH_KEY?.length}, Template ID: ${TEMPLATE_ID}`);

    const response = await axios.post(
      'https://api.msg91.com/api/v5/widget/sendOtp',
      {
        widgetId: TEMPLATE_ID,
        identifier: formattedMobile,
      },
      {
        headers: {
          'authkey': AUTH_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.type === 'success') {
      console.log(`[MSG91] OTP sent. Request ID: ${response.data.message}`);
      return {
        success: true,
        requestId: response.data.message,
      };
    }

    return {
      success: false,
      error: 'Failed to send OTP',
    };
  } catch (error: any) {
    console.error('[MSG91] Send OTP Error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to send OTP',
    };
  }
}

export async function verifyOTP(
  phone: string,
  otp: string,
  reqId: string
): Promise<VerifyOTPResponse> {
  try {
    const cleanMobile = phone.replace(/\D/g, '');
    const formattedMobile = `+91${cleanMobile}`;

    console.log(`[MSG91] Verifying OTP for ${formattedMobile}`);

    const response = await axios.post(
      'https://api.msg91.com/api/v5/widget/verifyOtp',
      {
        widgetId: TEMPLATE_ID,
        identifier: formattedMobile,
        otp: otp,
        reqId: reqId,
      },
      {
        headers: {
          'authkey': AUTH_KEY,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data.type === 'success') {
      console.log('[MSG91] OTP verified successfully');
      return { success: true };
    }

    return {
      success: false,
      error: 'Invalid OTP',
    };
  } catch (error: any) {
    console.error('[MSG91] Verify OTP Error:', error.response?.data || error.message);
    return {
      success: false,
      error: 'Invalid OTP',
    };
  }
}

export interface SendSMSResponse {
  success: boolean;
  error?: string;
}

/**
 * Send success SMS after registration or property posting
 * @param phone - Phone number (10 digits, without country code)
 * @param variables - Template variables (e.g., { name: "John", propertyId: "PROP123" })
 * @param templateId - Optional template ID (defaults to SUCCESS_TEMPLATE_ID from env)
 */
export async function sendSuccessSMS(
  phone: string,
  variables?: Record<string, string>,
  templateId?: string
): Promise<SendSMSResponse> {
  try {
    const cleanMobile = phone.replace(/\D/g, '');
    
    // Validate Indian mobile number (10 digits starting with 6-9)
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(cleanMobile)) {
      console.error('[MSG91] Invalid mobile number:', cleanMobile);
      return {
        success: false,
        error: 'Invalid mobile number',
      };
    }

    const formattedMobile = `91${cleanMobile}`;
    
    // Use provided template ID or fall back to environment variable
    const templateIdToUse = templateId || SUCCESS_TEMPLATE_ID;

    console.log(`[MSG91] Sending success SMS to ${formattedMobile}`);
    console.log(`[MSG91] Template ID: ${templateIdToUse}`);
    console.log(`[MSG91] Variables:`, variables);
    console.log('[MSG91] Environment check:', {
      hasAuthKey: !!AUTH_KEY && AUTH_KEY.length > 0,
      authKeyLength: AUTH_KEY.length,
      hasSuccessTemplateId: !!SUCCESS_TEMPLATE_ID && SUCCESS_TEMPLATE_ID.length > 0,
      usingCustomTemplate: !!templateId,
      nodeEnv: process.env.NODE_ENV,
    });

    // Check for missing environment variables
    if (!AUTH_KEY || AUTH_KEY.length === 0) {
      const errorMsg = 'MSG91_AUTH_KEY is missing or empty. Please set it in Vercel environment variables.';
      console.error('[MSG91]', errorMsg);
      console.error('[MSG91] Available env vars:', {
        MSG91_AUTH_KEY: process.env.MSG91_AUTH_KEY ? 'SET (hidden)' : 'NOT SET',
        MSG91_SUCCESS_TEMPLATE_ID: process.env.MSG91_SUCCESS_TEMPLATE_ID ? 'SET' : 'NOT SET',
      });
      return {
        success: false,
        error: errorMsg,
      };
    }

    if (!templateIdToUse || templateIdToUse.length === 0) {
      const errorMsg = 'Template ID is missing or empty. Please provide a template ID or set MSG91_SUCCESS_TEMPLATE_ID in Vercel environment variables.';
      console.error('[MSG91]', errorMsg);
      return {
        success: false,
        error: errorMsg,
      };
    }

    // MSG91 Flow API for sending SMS with template
    // Format: mobiles should be comma-separated string or array
    const payload: any = {
      template_id: templateIdToUse,
      sender: 'PERELT', // Sender ID (adjust if needed)
      short_url: '0', // Disable URL shortening
      mobiles: formattedMobile, // Format: 91XXXXXXXXXX
    };

    // Add variables if provided (MSG91 expects variables as a JSON string)
    if (variables && Object.keys(variables).length > 0) {
      payload.variables = JSON.stringify(variables);
    }

    console.log('[MSG91] Request payload:', JSON.stringify(payload, null, 2));

    try {
      // MSG91 Flow API endpoint
      const response = await axios.post(
        'https://control.msg91.com/api/v5/flow/',
        payload,
        {
          headers: {
            'authkey': AUTH_KEY,
            'Content-Type': 'application/json',
          },
          timeout: 10000, // 10 second timeout
        }
      );

      console.log('[MSG91] Response status:', response.status);
      console.log('[MSG91] Response data:', JSON.stringify(response.data, null, 2));

      if (response.data.type === 'success' || response.status === 200) {
        console.log(`[MSG91] Success SMS sent to ${formattedMobile}`);
        return {
          success: true,
        };
      }

      console.error('[MSG91] SMS sending failed. Response:', response.data);
      return {
        success: false,
        error: response.data.message || 'Failed to send SMS',
      };
    } catch (error: any) {
      console.error('[MSG91] API Error:', error.response?.data || error.message);
      console.error('[MSG91] Error details:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
      });
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Failed to send SMS',
      };
    }
  } catch (error: any) {
    console.error('[MSG91] Send SMS Error:', error.response?.data || error.message);
    // Don't fail the main operation if SMS fails
    return {
      success: false,
      error: error.response?.data?.message || 'Failed to send SMS',
    };
  }
}
