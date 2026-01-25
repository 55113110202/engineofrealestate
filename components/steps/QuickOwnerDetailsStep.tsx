'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface QuickOwnerDetailsStepProps {
  onComplete: (data: { name: string; mobile: string; email: string; userId: string }) => void;
}

export default function QuickOwnerDetailsStep({ onComplete }: QuickOwnerDetailsStepProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [reqId, setReqId] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [requiresOTP, setRequiresOTP] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [timer, setTimer] = useState(60);
  const [consentChecked, setConsentChecked] = useState(false);
  const [showTermsDialog, setShowTermsDialog] = useState(false);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email }),
      });

      const data = await response.json();

      console.log('[QuickOwnerDetailsStep] Send OTP response:', { 
        success: data.success, 
        requiresOTP: data.requiresOTP,
        requestId: data.requestId,
        error: data.error 
      });

      if (response.ok && data.success) {
        setReqId(data.requestId);
        setRequiresOTP(data.requiresOTP !== false); // Default to true if not specified
        
        if (data.requiresOTP === false) {
          // For international numbers, skip OTP and proceed directly
          console.log('[QuickOwnerDetailsStep] Skipping OTP for international number');
          setSuccess('Phone number verified!');
          // Automatically verify without OTP
          setTimeout(() => {
            handleVerifyOTPWithoutOTP(data.requestId);
          }, 500);
        } else {
          // For Indian numbers, OTP is required
          console.log('[QuickOwnerDetailsStep] OTP required, showing OTP form');
          setSuccess('OTP sent successfully! Check your phone.');
          setShowOTP(true);
          startTimer();
        }
      } else {
        const errorMsg = data.error || 'Failed to send OTP';
        console.error('[QuickOwnerDetailsStep] Failed to send OTP:', errorMsg);
        setError(errorMsg);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTPWithoutOTP = async (requestId: string) => {
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/verify-otp-quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email, otp: '000000', reqId: requestId }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess('Phone verified successfully!');
        setTimeout(() => {
          onComplete({
            name,
            mobile,
            email,
            userId: data.userId,
          });
        }, 1000);
      } else {
        setError(data.error || 'Verification failed');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/verify-otp-quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, mobile, email, otp, reqId }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess('Phone verified successfully!');
        setTimeout(() => {
          onComplete({
            name,
            mobile,
            email,
            userId: data.userId,
          });
        }, 1000);
      } else {
        setError(data.error || 'Invalid OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const startTimer = () => {
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleResendOTP = async () => {
    if (timer > 0) return;
    await handleSendOTP(new Event('submit') as any);
  };

  return (
    <div className="max-w-lg mx-auto space-y-4">
      {error && (
        <div className="p-3 border-2 border-red-500 bg-red-50 text-red-700 text-center text-sm font-light">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 border-2 border-green-500 bg-green-50 text-green-700 text-center text-sm font-light">
          {success}
        </div>
      )}

      {!showOTP ? (
        <form onSubmit={handleSendOTP} className="space-y-3">
          <div>
            <label className="block text-white text-xs mb-2 uppercase tracking-wide font-light" style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}>
              Customer Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter customer name"
              className="w-full px-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
              style={{ borderRadius: '0', WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
              required
              minLength={3}
            />
          </div>

          <div>
            <label className="block text-white text-xs mb-2 uppercase tracking-wide font-light" style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}>
              Mobile Number <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#666666] font-light text-sm">
                +91
              </span>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Mobile Number"
                className="w-full pl-14 pr-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
                style={{ borderRadius: '0', WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                required
                maxLength={10}
              />
            </div>
          </div>

          <div>
            <label className="block text-white text-xs mb-2 uppercase tracking-wide font-light" style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}>
              Email Address <span className="text-red-400">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="customer@email.com"
              className="w-full px-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
              style={{ borderRadius: '0', WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading || name.length < 3 || mobile.length !== 10 || !email}
            className="w-full px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-all duration-300 uppercase tracking-wide font-light text-sm disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#D89E28] hover:border-[#C28E23]"
            style={{ letterSpacing: '0.1em', borderRadius: '0', WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
          >
            {loading ? 'Sending OTP...' : 'Continue'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <div>
            <label className="block text-white text-sm mb-2 uppercase tracking-wider">
              Enter OTP
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="123456"
              className="w-full px-4 py-3 bg-white border border-gray-300 text-center text-2xl tracking-widest text-gray-900 focus:outline-none focus:border-[#D89E28] transition-colors"
              required
              maxLength={6}
              autoFocus
            />
            <p className="mt-2 text-xs text-gray-300 text-center">
              OTP sent to +91{mobile}
            </p>
          </div>

          {/* Consent Checkbox */}
          <div className="bg-white/10 border border-white/20 rounded-lg p-4">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                required
                className="mt-1 w-4 h-4 text-[#D89E28] border-gray-300 rounded focus:ring-[#D89E28] bg-white"
              />
              <span className="text-sm text-white leading-relaxed">
                By submitting this form you consent to PE-Realtors and its affiliates contacting you regarding your property listing. Communications may include phone calls, SMS/text messages, email, and other electronic messages.
                <br />
                <span className="text-xs text-gray-300 mt-1 inline-block">
                  Please review our{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowTermsDialog(true);
                    }}
                    className="text-[#D89E28] hover:underline cursor-pointer"
                  >
                    Terms and Privacy Policy
                  </button>{' '}
                  for the most current information. *
                </span>
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading || otp.length !== 6 || !consentChecked}
            className="w-full px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>

          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={() => {
                setShowOTP(false);
                setOtp('');
                setError('');
              }}
              className="text-white hover:text-[#D89E28] font-medium transition-colors"
            >
              ← Change Number
            </button>
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={timer > 0}
              className="text-white hover:text-[#D89E28] font-medium disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {timer > 0 ? `Resend in ${timer}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}

      {/* Terms and Conditions Dialog */}
      <Dialog open={showTermsDialog} onOpenChange={setShowTermsDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-3xl md:text-4xl font-light text-[#2d2d2d] mb-4">
              Terms and Conditions
            </DialogTitle>
          </DialogHeader>
          <div className="prose prose-lg max-w-none font-light text-gray-600">
            <p className="mb-6">
              Welcome to PE Realtors. These Terms and Conditions govern your use of our website (www.perealtors.com) and the services provided by PE Realtors. By accessing our website or engaging our services, you agree to be bound by these terms.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">1. Services</h2>
            <p className="mb-4">
              PE Realtors provides real estate consultancy, property management, legal verification, property sourcing, and marketing services. We act as facilitators and advisors in real estate transactions. While we strive to provide accurate and verified information, final due diligence rests with the buyer/tenant.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">2. Property Listings</h2>
            <p className="mb-4">
              All property information, including pricing, dimensions, and availability, is subject to change. "Certified Listings" indicates properties that have undergone our internal verification process at the time of listing; however, users are advised to verify details independently before entering into any transaction.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">3. User Obligations</h2>
            <p className="mb-4">
              You agree to provide accurate information when contacting us or listing a property. You shall not use our platform for any unlawful purpose or to post misleading information.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">4. OTP Verification and Consent</h2>
            <p className="mb-4">
              By providing the One-Time Password (OTP) sent to your registered mobile number, you acknowledge and agree that such action constitutes your explicit consent and approval for PE Realtors to process your property listing request, contact you regarding the same, and use your provided information in accordance with our Privacy Policy and these Terms and Conditions.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">5. Professional Fees & Brokerage</h2>
            <p className="mb-4">
              Our services (Consultation, Legal, Property Management) may attract professional fees or brokerage charges as per standard market practices or specific agreements signed with you. These fees are payable upon successful conclusion of the service or transaction.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">6. Limitation of Liability</h2>
            <p className="mb-4">
              PE Realtors shall not be liable for any direct, indirect, incidental, or consequential damages arising out of the use of our services or website. We are not responsible for the actions or omissions of third parties, including developers, owners, or other agents.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">7. Intellectual Property</h2>
            <p className="mb-4">
              All content on this website, including logos, text, and images, is the property of PE Realtors and protected by copyright laws. Unauthorized use is prohibited.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">8. Jurisdiction</h2>
            <p className="mb-4">
              These terms are governed by the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.
            </p>

            <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">9. Contact Us</h2>
            <p className="mb-4">
              If you have any questions regarding these Terms and Conditions, please contact us at <a href="mailto:pe@perealtors.com" className="text-[#D89E28] hover:underline">pe@perealtors.com</a>.
            </p>

            <p className="text-sm text-gray-400 mt-12">
              Last Updated: December 2025
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
