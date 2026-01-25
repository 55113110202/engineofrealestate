'use client';

import { useState } from 'react';

interface AssociateLoginProps {
  onClose?: () => void;
}

export default function AssociateLogin({ onClose }: AssociateLoginProps) {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [reqId, setReqId] = useState('');
  const [showOTP, setShowOTP] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [timer, setTimer] = useState(60);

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

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: 'Associate',
          mobile, 
          email: ''
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setReqId(data.requestId);
        setSuccess('OTP sent successfully! Check your phone.');
        setShowOTP(true);
        startTimer();
      } else {
        setError(data.error || 'Failed to send OTP');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const verifyResponse = await fetch('/api/verify-otp-quick', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Associate',
          mobile,
          email: `${mobile}@associate.temp`,
          otp,
          reqId,
        }),
      });

      const verifyData = await verifyResponse.json();

      if (verifyResponse.ok && verifyData.success) {
        const loginResponse = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mobile,
            verified: true,
          }),
        });

        const loginData = await loginResponse.json();

        if (loginResponse.ok && loginData.success) {
          setSuccess('Login successful!');
          
          setTimeout(() => {
            if (onClose) {
              onClose();
            }
            window.location.href = '/associate/list-property';
          }, 1000);
        } else {
          setError(loginData.error || 'Login failed');
        }
      } else {
        setError(verifyData.error || 'Invalid OTP');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = () => {
    if (timer > 0) return;
    setShowOTP(false);
    setOtp('');
    setError('');
    setSuccess('');
    handleSendOTP(new Event('submit') as unknown as React.FormEvent);
  };

  return (
    <div className="w-full max-w-md mx-auto p-6">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-light tracking-tight mb-2" style={{ color: '#2d2d2d' }}>
          Associate Login
        </h2>
        <p className="text-sm font-light" style={{ color: '#666666' }}>
          Enter your phone number to continue
        </p>
      </div>

      {!showOTP ? (
        <form onSubmit={handleSendOTP} className="space-y-4">
          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">
              Mobile Number *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">
                +91
              </span>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Mobile Number"
                className="w-full pl-14 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D89E28] focus:border-[#D89E28] text-gray-900"
                required
                maxLength={10}
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || mobile.length !== 10}
            className="w-full py-3 rounded-lg font-light transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
            style={{ 
              backgroundColor: loading || mobile.length !== 10 ? '#9CA3AF' : '#D89E28'
            }}
            onMouseEnter={(e) => {
              if (!loading && mobile.length === 10) {
                e.currentTarget.style.backgroundColor = '#C28E23';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading && mobile.length === 10) {
                e.currentTarget.style.backgroundColor = '#D89E28';
              }
            }}
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <div>
            <label className="block text-sm font-light text-gray-700 mb-2">
              Enter OTP *
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="123456"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-widest text-gray-900 focus:ring-2 focus:ring-[#D89E28] focus:border-[#D89E28]"
              required
              maxLength={6}
              autoFocus
            />
            <p className="mt-2 text-xs text-gray-500 text-center">
              OTP sent to +91{mobile}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full py-3 rounded-lg font-light transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed text-white"
            style={{ 
              backgroundColor: loading || otp.length !== 6 ? '#9CA3AF' : '#D89E28'
            }}
            onMouseEnter={(e) => {
              if (!loading && otp.length === 6) {
                e.currentTarget.style.backgroundColor = '#C28E23';
              }
            }}
            onMouseLeave={(e) => {
              if (!loading && otp.length === 6) {
                e.currentTarget.style.backgroundColor = '#D89E28';
              }
            }}
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          <div className="text-center">
            <button
              type="button"
              onClick={handleResendOTP}
              disabled={timer > 0}
              className="text-sm font-light transition-opacity disabled:opacity-50"
              style={{ color: '#D89E28' }}
            >
              {timer > 0 ? `Resend OTP in ${timer}s` : 'Resend OTP'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
