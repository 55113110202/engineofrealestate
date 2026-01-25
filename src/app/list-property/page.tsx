'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PEListingsHero } from '@/components/pe-listings-hero';
import ProgressBar from '@/components/ProgressBar';
import QuickOwnerDetailsStep from '@/components/steps/QuickOwnerDetailsStep';
import AssociateCustomerDetailsStep from '@/components/steps/AssociateCustomerDetailsStep';
import CategoryStep from '@/components/steps/CategoryStep';
import TransactionStep from '@/components/steps/TransactionStep';
import PropertyTypeStep from '@/components/steps/PropertyTypeStep';
import PropertyDetailsStep from '@/components/steps/PropertyDetailsStep';
import ProjectDetailsStep from '@/components/steps/ProjectDetailsStep';
import SuccessStep from '@/components/steps/SuccessStep';

export default function ListPropertyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAssociate, setIsAssociate] = useState<boolean | null>(null); // null = loading
  const [associateId, setAssociateId] = useState('');
  const [ownerData, setOwnerData] = useState({
    name: '',
    mobile: '',
    email: '',
    userId: '',
  });
  const [category, setCategory] = useState<'residential' | 'commercial' | 'agricultural' | 'industrial' | 'project' | ''>('');
  const [transactionType, setTransactionType] = useState<'sale' | 'rent' | 'lease' | ''>('');
  const [propertyType, setPropertyType] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [slug, setSlug] = useState('');

  // Check if associate is logged in via secure session
  useEffect(() => {
    async function checkSession() {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();
        if (data.authenticated && data.mobile) {
          setIsAssociate(true);
          setAssociateId(data.mobile);
        } else {
          setIsAssociate(false);
        }
      } catch {
        setIsAssociate(false);
      }
    }
    checkSession();
  }, []);

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);

  const handleOwnerDetailsComplete = (data: {
    name: string;
    mobile: string;
    email: string;
    userId: string;
  }) => {
    setOwnerData(data);
    setCurrentStep(2); // Go directly to CategoryStep
  };

  const handleCategorySelect = (selectedCategory: 'residential' | 'commercial' | 'agricultural' | 'industrial' | 'project') => {
    setCategory(selectedCategory);
    
    // Auto-skip for Industrial: only Site + Sale
    if (selectedCategory === 'industrial') {
      setTransactionType('sale');
      setPropertyType('site');
      setCurrentStep(5); // Skip to property details
    } 
    // Auto-skip for Agricultural: only Land + Sale
    else if (selectedCategory === 'agricultural') {
      setTransactionType('sale');
      setPropertyType('land');
      setCurrentStep(5); // Skip to property details
    }
    // Project category - skip transaction/type, go directly to project form
    else if (selectedCategory === 'project') {
      setTransactionType('sale'); // Projects are always sale
      setPropertyType('project'); // Set property type to project
      setCurrentStep(5); // Skip to project details form
    }
    else {
      setCurrentStep(3); // Go to transaction selection
    }
  };

  const handleTransactionSelect = (type: 'sale' | 'rent' | 'lease') => {
    setTransactionType(type);
    setCurrentStep(4); // Go to property type selection
  };

  const handlePropertyTypeSelect = (type: string) => {
    setPropertyType(type);
    setCurrentStep(5); // Go to property details
  };

  const handlePropertySubmit = async (propertyData: Record<string, any>) => {
    setSubmitting(true);
    try {
      console.log('[Frontend] Submitting property:', {
        ownerId: ownerData.userId,
        category,
        propertyType,
        transactionType,
        isAssociate,
        associateId,
        propertyDataKeys: Object.keys(propertyData),
      });

      const response = await fetch('/api/submit-property', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerId: ownerData.userId,
          category,
          propertyType,
          transactionType,
          propertyData,
          ...(isAssociate && associateId && { associateId }), // Include associate_id if associate is logged in
        }),
      });

      console.log('[Frontend] Response status:', response.status, response.statusText);
      console.log('[Frontend] Response headers:', Object.fromEntries(response.headers.entries()));

      // Get response text first to see what we're actually receiving
      const responseText = await response.text();
      console.log('[Frontend] Raw response text:', responseText);
      console.log('[Frontend] Response text length:', responseText.length);

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.error('[Frontend] Non-JSON response. Content-Type:', contentType);
        console.error('[Frontend] Response text:', responseText);
        alert(`Server error: ${response.status} ${response.statusText}. Response is not JSON. Please check console for details.`);
        return;
      }

      // Parse JSON
      let data: any = {};
      try {
        if (responseText && responseText.trim().length > 0) {
          data = JSON.parse(responseText);
        } else {
          console.warn('[Frontend] Empty response body');
          data = { success: false, error: 'Empty response from server' };
        }
      } catch (parseError: any) {
        console.error('[Frontend] JSON parse error:', parseError);
        console.error('[Frontend] Failed to parse:', responseText);
        alert(`Error parsing server response. Please check console for details.`);
        return;
      }

      console.log('[Frontend] Parsed response data:', data);
      console.log('[Frontend] Data keys:', Object.keys(data));

      if (response.ok && data.success) {
        setSlug(data.slug);
        setCurrentStep(6);
      } else {
        const errorMessage = data.error || data.details || data.message || 'Failed to submit property';
        console.error('[Frontend] Property submission error:', {
          status: response.status,
          statusText: response.statusText,
          data: data,
        });
        alert(errorMessage);
      }
    } catch (error: any) {
      console.error('[Frontend] Network/Parse error:', error);
      alert(`Error: ${error.message || 'Please check console for details and try again.'}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const totalSteps = 6;

  return (
    <div className="w-full" style={{ backgroundColor: '#2d2d2d' }}>
      <Header />
      
      {currentStep === 1 && <PEListingsHero />}
      
      <section className="flex items-start justify-center pt-24 pb-4 px-4 relative overflow-hidden min-h-screen" style={{
        backgroundImage: 'linear-gradient(to bottom, #2d2d2d, #3a3a3a, #474747, #545454, #616161, #6e6e6e, #7b7b7b, #888888)'
      }}>
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div 
            className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{
              background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)',
              top: '10%',
              left: '10%',
              animationDuration: '8s',
            }}
          />
          <div 
            className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{
              background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)',
              bottom: '10%',
              right: '10%',
              animationDuration: '10s',
              animationDelay: '2s',
            }}
          />
          <div 
            className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl animate-pulse"
            style={{
              background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)',
              top: '50%',
              right: '20%',
              animationDuration: '12s',
              animationDelay: '4s',
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 w-full">
          {currentStep === 1 && (
            <div className="text-center mb-6">
              <h1 className="text-4xl md:text-5xl font-light mb-2" style={{ color: 'white' }}>
                List Your Property
              </h1>
              <p className="text-lg md:text-xl mb-4" style={{ color: '#EEEEEE' }}>
                Quick & easy - takes less than 90 seconds
              </p>
              <motion.div 
                className="h-px w-24 bg-[#D89E28] mx-auto"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 96, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              ></motion.div>
            </div>
          )}

          {currentStep === 1 && (
              isAssociate === null ? (
                // Loading state while checking associate status
                <div className="max-w-lg mx-auto text-center py-12">
                  <div className="w-8 h-8 border-2 border-[#D89E28] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-white text-sm font-light">Loading...</p>
                </div>
              ) : isAssociate ? (
                <AssociateCustomerDetailsStep
                  onComplete={handleOwnerDetailsComplete}
                />
              ) : (
                <QuickOwnerDetailsStep
                  onComplete={handleOwnerDetailsComplete}
                />
              )
            )}

            {currentStep === 2 && (
              <CategoryStep 
                onSelect={handleCategorySelect} 
                onBack={handleBack}
                showProject={isAssociate === true}
              />
            )}

            {currentStep === 3 && category && (
              <TransactionStep
                category={category}
                onSelect={handleTransactionSelect}
                onBack={handleBack}
              />
            )}

            {currentStep === 4 && category && transactionType && (
              <PropertyTypeStep
                category={category}
                transactionType={transactionType}
                onSelect={handlePropertyTypeSelect}
                onBack={handleBack}
              />
            )}

            {currentStep === 5 && category === 'project' && (
              <ProjectDetailsStep
                ownerData={ownerData}
                onSubmit={handlePropertySubmit}
                onBack={handleBack}
                submitting={submitting}
              />
            )}

            {currentStep === 5 && category && propertyType && transactionType && category !== 'project' && (
              <PropertyDetailsStep
                category={category}
                propertyType={propertyType}
                transactionType={transactionType}
                ownerData={ownerData}
                onSubmit={handlePropertySubmit}
                onBack={handleBack}
                submitting={submitting}
              />
            )}

            {currentStep === 6 && (
              <div className="max-w-2xl mx-auto">
                {/* Swiss Design Success Message */}
                <div className="bg-white p-6 md:p-12 border-2 border-[#D89E28]">
                  <div className="text-center space-y-4 md:space-y-6">
                    {/* Success Icon with Golden Line */}
                    <div className="inline-block">
                      <div className="w-16 md:w-20 h-0.5 bg-[#D89E28] mx-auto mb-4 md:mb-6"></div>
                      <div className="w-20 h-20 md:w-24 md:h-24 border-2 border-[#D89E28] flex items-center justify-center mx-auto mb-4 md:mb-6">
                        <svg className="w-10 h-10 md:w-12 md:h-12 text-[#D89E28]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>

                    {/* Swiss Typography */}
                    <div className="space-y-3 md:space-y-4">
                      <h2
                        className="text-2xl md:text-4xl font-light tracking-tight"
                        style={{
                          color: '#2d2d2d',
                          letterSpacing: '-0.02em',
                          fontWeight: 300,
                          lineHeight: '1.2'
                        }}
                      >
                        Property Submitted Successfully!
                      </h2>
                      <p
                        className="text-xs md:text-base font-light uppercase tracking-widest"
                        style={{
                          color: '#666666',
                          letterSpacing: '0.15em'
                        }}
                      >
                        Your property has been submitted for review
                      </p>
                      <p
                        className="text-xs md:text-sm font-light"
                        style={{
                          color: '#666666',
                          lineHeight: '1.8'
                        }}
                      >
                        Our team will contact you soon to complete the listing process.
                      </p>
                    </div>

                    {/* Swiss Style Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center pt-4 md:pt-6 border-t-2 border-[#E5E5E5]">
                      <button
                        onClick={() => window.location.href = '/'}
                        className="px-6 md:px-8 py-2.5 md:py-3 border-2 transition-all font-light text-xs md:text-sm uppercase tracking-wide"
                        style={{
                          backgroundColor: '#D89E28',
                          borderColor: '#D89E28',
                          color: 'white',
                          letterSpacing: '0.1em'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#C28E23';
                          e.currentTarget.style.borderColor = '#C28E23';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#D89E28';
                          e.currentTarget.style.borderColor = '#D89E28';
                        }}
                      >
                        Go to Home
                      </button>
                      <button
                        onClick={() => window.location.reload()}
                        className="px-6 md:px-8 py-2.5 md:py-3 border-2 border-[#E5E5E5] bg-white text-[#2d2d2d] font-light text-xs md:text-sm uppercase tracking-wide hover:border-[#D89E28] hover:bg-[#D89E28]/10 transition-all"
                        style={{
                          letterSpacing: '0.1em'
                        }}
                      >
                        List Another Property
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
