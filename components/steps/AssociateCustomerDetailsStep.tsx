'use client';

import { useState } from 'react';

interface AssociateCustomerDetailsStepProps {
  onComplete: (data: { name: string; mobile: string; email: string; userId: string }) => void;
}

export default function AssociateCustomerDetailsStep({ onComplete }: AssociateCustomerDetailsStepProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerMobile, setCustomerMobile] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    if (customerName.trim().length < 3) {
      setErrorMsg('Name must be at least 3 characters');
      setIsLoading(false);
      return;
    }

    const mobilePattern = /^[6-9]\d{9}$/;
    const sanitizedMobile = customerMobile.replace(/\D/g, '');

    if (!mobilePattern.test(sanitizedMobile)) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number');
      setIsLoading(false);
      return;
    }

    if (!customerEmail || !customerEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/create-customer-associate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: customerName.trim(), 
          mobile: sanitizedMobile, 
          email: customerEmail.trim() 
        }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        onComplete({
          name: customerName.trim(),
          mobile: sanitizedMobile,
          email: customerEmail.trim(),
          userId: result.userId,
        });
      } else {
        setErrorMsg(result.error || 'Failed to create customer record');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-4">
      {errorMsg && (
        <div className="p-3 border-2 border-red-500 bg-red-50 text-red-700 text-center text-sm font-light">
          {errorMsg}
        </div>
      )}

      <form onSubmit={onFormSubmit} className="space-y-3">
        <div>
          <label 
            className="block text-xs mb-2 uppercase tracking-wide font-light" 
            style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}
          >
            Customer Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            className="w-full px-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
            style={{ borderRadius: '0' }}
            required
            minLength={3}
          />
        </div>

        <div>
          <label 
            className="block text-xs mb-2 uppercase tracking-wide font-light" 
            style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}
          >
            Mobile Number <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#666666] font-light text-sm">
              +91
            </span>
            <input
              type="tel"
              value={customerMobile}
              onChange={(e) => setCustomerMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Mobile Number"
              className="w-full pl-14 pr-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
              style={{ borderRadius: '0' }}
              required
              maxLength={10}
            />
          </div>
        </div>

        <div>
          <label 
            className="block text-xs mb-2 uppercase tracking-wide font-light" 
            style={{ letterSpacing: '0.05em', color: '#EEEEEE' }}
          >
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            placeholder="customer@email.com"
            className="w-full px-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm"
            style={{ borderRadius: '0' }}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || customerName.length < 3 || customerMobile.length !== 10 || !customerEmail}
          className="w-full px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-all duration-300 uppercase tracking-wide font-light text-sm disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#D89E28] hover:border-[#C28E23]"
          style={{ letterSpacing: '0.1em', borderRadius: '0' }}
        >
          {isLoading ? 'Creating Record...' : 'Continue'}
        </button>
      </form>
    </div>
  );
}

