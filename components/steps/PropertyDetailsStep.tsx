'use client';

import { useState, useEffect } from 'react';
import DynamicField from '../fields/DynamicField';
import AIField from '../fields/AIField';
import TagsInput from '../fields/TagsInput';
import TemplateSummary from '../ui/TemplateSummary';
import ValidationSummary from '../ui/ValidationSummary';
import { getFieldsForPropertyType, FIELD_METADATA, getUSPSuggestions } from '@/lib/fieldMapping';

interface PropertyDetailsStepProps {
  category: string;
  propertyType: string;
  transactionType: string;
  ownerData: {
    name: string;
    mobile: string;
    email: string;
    userId: string;
    pincode?: string;
    fullAddress?: string;
  };
  onSubmit: (data: Record<string, any>) => void;
  onBack?: () => void;
  submitting?: boolean;
}

export default function PropertyDetailsStep({
  category,
  propertyType,
  transactionType,
  ownerData,
  onSubmit,
  onBack,
  submitting = false,
}: PropertyDetailsStepProps) {
  const allFields = getFieldsForPropertyType(category, propertyType, transactionType);
  const templateId = `${category}_${propertyType}_${transactionType}`;
  
  // Load saved data from localStorage
  const [currentSubStep, setCurrentSubStep] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`form_substep_${templateId}`);
      return saved ? parseInt(saved) : 1;
    }
    return 1;
  });
  
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    // Pre-fill with owner's pincode and default values
    const defaults: Record<string, any> = {
      is_odd_dimention: 'No', // Default value for odd dimension plot
      multiple_units: false, // Default value for multiple units
      state: 'Karnataka', // Default state
    };
    
    // Add rent_terms default only if template includes it AND transaction type is rent (not lease)
    if (allFields.includes('rent_terms')) {
      if (transactionType === 'rent') {
        defaults.rent_terms = `Rent paid in Advance.
Rent Agreement for 11 months - Renewable.
5% annual increment.
30 days Notice Period.
1 month rent / painting charges at actuals at the time of vacating.
Electricity Bill is Separate.
Water Bill will be shared.`;
      } else if (transactionType === 'lease') {
        // Explicitly set to empty string for lease properties
        defaults.rent_terms = '';
      }
    }
    
    if (ownerData.pincode) {
      defaults.pincode = ownerData.pincode;
    }
    
    // Load saved data and merge with defaults
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`form_data_${templateId}`);
      if (saved) {
        const savedData = JSON.parse(saved);
        // Merge: defaults first, then saved data, but keep defaults for empty fields
        const merged = { ...defaults };
        Object.keys(savedData).forEach(key => {
          // Only override if saved value is not empty
          if (savedData[key] !== '' && savedData[key] !== null && savedData[key] !== undefined) {
            // For lease properties, don't load rental terms (they should be blank)
            if (key === 'rent_terms' && transactionType === 'lease') {
              // Don't load saved rent_terms for lease - keep it blank
              return;
            }
            merged[key] = savedData[key];
          }
        });
        return merged;
      }
    }
    
    return defaults;
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Smart field grouping
  const basicFields = ['gated_community', 'project_name', 'project_type', 'multiple_units', 'units', 'bedrooms', 'bathrooms', 'balconies', 'duplex'];
  const measurementFields = ['super_built_up_area', 'carpet_area', 'uds_sqft', 'acers', 'guntas', 'site_width', 'site_breadth', 'total_site_area', 'is_odd_dimention', 'north_side_sft', 'east_side_sft', 'south_side_sft', 'west_side_sft'];
  const buildingFields = ['property_age', 'total_floors', 'property_floor', 'lift', 'car_parking_available', 'car_parking_number', 'toilet', 'flooring', 'furnishing', 'construction_type', 'modular_kitchen', 'pooja_room', 'road_hit'];
  const facingFields = ['door_facing', 'plot_facing', 'site_facing', 'road_width'];
  const pricingFields = ['sale_price', 'sale_price_negotiable', 'rent_price', 'rent_price_negotiable', 'lease_price', 'deposit', 'deposit_negoitable', 'maintenance', 'rent_yielding'];
  const marketingFields = ['usps', 'owner_expectation', 'amenities'];
  const locationFields = ['state', 'address', 'nearest_location', 'area', 'city', 'pincode', 'google_location', 'title_legal', 'other_title'];
  const availabilityFields = ['is_avaialble_immediately', 'availability_date', 'rent_terms'];
  const mediaFields = ['photos', 'youtube_link'];
  const aiFields = ['title', 'description'];

  const fieldGroups = {
    1: allFields.filter((f) => basicFields.includes(f) || measurementFields.includes(f) || buildingFields.includes(f) || facingFields.includes(f)),
    2: allFields.filter((f) => pricingFields.includes(f)),
    3: marketingFields.filter((f) => allFields.includes(f)),
    4: allFields.filter((f) => locationFields.includes(f) || availabilityFields.includes(f) || mediaFields.includes(f) || aiFields.includes(f)),
  };

  const currentFields = fieldGroups[currentSubStep as keyof typeof fieldGroups];

  // Check if field should be visible based on conditions
  const isFieldVisible = (fieldKey: string): boolean => {
    const metadata = FIELD_METADATA[fieldKey];
    if (!metadata?.conditionalOn) {
      // Special handling for bedrooms, bathrooms, balconies, duplex
      // Hide them if multiple_units is true AND multiple_units exists in template
      if (['bedrooms', 'bathrooms', 'balconies', 'duplex'].includes(fieldKey)) {
        if (allFields.includes('multiple_units') && formData.multiple_units === true) {
          return false;
        }
      }
      return true;
    }

    const conditionField = metadata.conditionalOn;
    const conditionValue = metadata.conditionalValue;
    const currentValue = formData[conditionField];

    // Special handling for boolean conditions
    if (typeof conditionValue === 'boolean') {
      // Convert currentValue to boolean for comparison
      const boolValue = currentValue === true || currentValue === 'true';
      return boolValue === conditionValue;
    }

    return currentValue === conditionValue;
  };

  const visibleFields = currentFields.filter(isFieldVisible);

  // Auto-save to localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`form_data_${templateId}`, JSON.stringify(formData));
      localStorage.setItem(`form_substep_${templateId}`, currentSubStep.toString());
    }
  }, [formData, currentSubStep, templateId]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Alt + Right Arrow = Next
      if (e.altKey && e.key === 'ArrowRight' && currentSubStep < 4) {
        e.preventDefault();
        handleNext();
      }
      // Alt + Left Arrow = Back
      if (e.altKey && e.key === 'ArrowLeft' && currentSubStep > 1) {
        e.preventDefault();
        handleBack();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSubStep, formData, errors]);

  const handleFieldChange = (fieldKey: string, value: any) => {
    setFormData((prev) => {
      const newData = { ...prev, [fieldKey]: value };
      
      // Auto-calculate total_site_area when width or breadth changes
      if (fieldKey === 'site_width' || fieldKey === 'site_breadth') {
        const width = fieldKey === 'site_width' ? value : prev.site_width;
        const breadth = fieldKey === 'site_breadth' ? value : prev.site_breadth;
        
        if (width && breadth && !isNaN(width) && !isNaN(breadth)) {
          newData.total_site_area = Number(width) * Number(breadth);
        }
      }
      
      return newData;
    });
    
    if (errors[fieldKey]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[fieldKey];
        return newErrors;
      });
    }
  };

  const validateCurrentStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    visibleFields.forEach((fieldKey) => {
      const metadata = FIELD_METADATA[fieldKey];
      if (metadata.required) {
        const value = formData[fieldKey];
        if (
          value === undefined ||
          value === null ||
          value === '' ||
          (Array.isArray(value) && value.length === 0)
        ) {
          newErrors[fieldKey] = `${metadata.label} is required`;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentSubStep < 4) {
        setCurrentSubStep(currentSubStep + 1);
      }
    } else {
      const firstErrorField = Object.keys(errors)[0];
      const element = document.getElementById(`field-${firstErrorField}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleBack = () => {
    if (currentSubStep > 1) {
      setCurrentSubStep(currentSubStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCurrentStep()) {
      // Clear saved data on successful submit
      if (typeof window !== 'undefined') {
        localStorage.removeItem(`form_data_${templateId}`);
        localStorage.removeItem(`form_substep_${templateId}`);
      }
      onSubmit(formData);
    }
  };

  const handleClearSaved = () => {
    if (confirm('Are you sure you want to clear all saved data?')) {
      setFormData({});
      setCurrentSubStep(1);
      if (typeof window !== 'undefined') {
        localStorage.removeItem(`form_data_${templateId}`);
        localStorage.removeItem(`form_substep_${templateId}`);
      }
    }
  };

  const getStepTitle = () => {
    switch (currentSubStep) {
      case 1:
        return 'Property Specifications';
      case 2:
        return 'Pricing Details';
      case 3:
        return 'Marketing Information';
      case 4:
        return 'Location, Media & AI Content';
      default:
        return 'Property Details';
    }
  };

  // Calculate progress
  const totalFields = allFields.length;
  const completedFields = Object.keys(formData).filter(key => {
    const value = formData[key];
    return value !== undefined && value !== null && value !== '' && (!Array.isArray(value) || value.length > 0);
  }).length;
  const progressPercentage = Math.round((completedFields / totalFields) * 100);

  const formatText = (text: string) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Swiss Design Header */}
      <div className="text-center mb-8">
        <div className="inline-block mb-4">
          <div className="w-20 h-0.5 bg-[#D89E28] mx-auto"></div>
        </div>
        <h2
          className="text-3xl md:text-4xl font-light tracking-tight mb-3"
          style={{
            color: 'white',
            letterSpacing: '-0.02em',
            fontWeight: 300,
            lineHeight: '1.2'
          }}
        >
          {getStepTitle()}
        </h2>
        <p
          className="text-xs md:text-sm font-light tracking-widest uppercase mb-2"
          style={{
            color: 'white',
            letterSpacing: '0.12em'
          }}
        >
          {formatText(category)} • {formatText(propertyType)} • {formatText(transactionType)}
        </p>
        {completedFields > 0 && (
          <button
            type="button"
            onClick={handleClearSaved}
            className="text-xs uppercase tracking-widest font-light text-red-400 hover:text-red-300 transition-opacity hover:opacity-70 mt-2"
            style={{ letterSpacing: '0.15em' }}
          >
            Clear Saved Data
          </button>
        )}
      </div>

      {/* White container for form fields */}
      <div className="bg-white p-6 md:p-8 border-2 border-[#E5E5E5]">
        <form onSubmit={handleSubmit} className="space-y-6">
        {/* Validation Summary */}
        <ValidationSummary 
          errors={errors}
          onFieldClick={(fieldKey) => {
            const element = document.getElementById(`field-${fieldKey}`);
            element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }}
        />

        {visibleFields.map((fieldKey) => {
          const isAIField = fieldKey === 'title' || fieldKey === 'description';
          const aiType = fieldKey === 'title' ? 'title' : fieldKey === 'description' ? 'description' : undefined;
          const isUSPField = fieldKey === 'usps';

          // Get dynamic USP suggestions based on category and property type
          const uspSuggestions = isUSPField 
            ? getUSPSuggestions(category, propertyType)
            : FIELD_METADATA[fieldKey]?.suggestions || [];

          return (
            <div key={fieldKey} id={`field-${fieldKey}`}>
              {isAIField ? (
                <AIField
                  fieldKey={fieldKey}
                  value={formData[fieldKey]}
                  onChange={(value) => handleFieldChange(fieldKey, value)}
                  error={errors[fieldKey]}
                  propertyData={{
                    category,
                    propertyType,
                    transactionType,
                    ...formData,
                  }}
                  aiType={aiType}
                />
              ) : isUSPField ? (
                <div className="space-y-2">
                  <label className="block text-sm font-light text-[#2d2d2d] uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
                    {FIELD_METADATA[fieldKey]?.label}
                    {FIELD_METADATA[fieldKey]?.required && <span className="text-red-400 ml-1">*</span>}
                  </label>
                  <TagsInput
                    value={formData[fieldKey] || []}
                    onChange={(value) => handleFieldChange(fieldKey, value)}
                    suggestions={uspSuggestions}
                    placeholder="Add unique selling points..."
                  />
                  {errors[fieldKey] && <p className="text-sm text-red-400 font-light">{errors[fieldKey]}</p>}
                </div>
              ) : (
                <div>
                  {fieldKey === 'rent_terms' && transactionType === 'lease' ? (
                    <div className="space-y-2">
                      <label className="block text-sm font-light text-[#2d2d2d] uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
                        Lease Terms (Edit as per your terms)
                        {FIELD_METADATA[fieldKey]?.required && <span className="text-red-400 ml-1">*</span>}
                      </label>
                      <textarea
                        value={formData[fieldKey] || ''}
                        onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                        placeholder=""
                        className={`w-full px-4 py-3 border-2 focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] bg-white border-[#E5E5E5] placeholder:text-[#999999] ${
                          errors[fieldKey] ? 'border-red-400 focus:border-red-400' : ''
                        }`}
                        required={FIELD_METADATA[fieldKey]?.required}
                        maxLength={FIELD_METADATA[fieldKey]?.maxLength}
                        rows={FIELD_METADATA[fieldKey]?.rows || 4}
                      />
                      {FIELD_METADATA[fieldKey]?.maxLength && (
                        <div className="mt-1 text-xs text-[#666666] text-right font-light">
                          {(formData[fieldKey] || '').length}/{FIELD_METADATA[fieldKey]?.maxLength} characters
                        </div>
                      )}
                      {errors[fieldKey] && <p className="text-sm text-red-400 font-light">{errors[fieldKey]}</p>}
                    </div>
                  ) : (
                    <DynamicField
                      fieldKey={fieldKey}
                      value={formData[fieldKey]}
                      onChange={(value) => handleFieldChange(fieldKey, value)}
                      error={errors[fieldKey]}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}

        <div className="flex justify-between pt-6 border-t-2 border-[#E5E5E5]">
          {/* Back button - Swiss minimalist style */}
          {currentSubStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="text-xs uppercase tracking-widest font-light transition-opacity hover:opacity-70 flex items-center gap-2"
              style={{
                color: '#666666',
                letterSpacing: '0.15em'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back
            </button>
          ) : onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="text-xs uppercase tracking-widest font-light transition-opacity hover:opacity-70 flex items-center gap-2"
              style={{
                color: '#666666',
                letterSpacing: '0.15em'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Property Type
            </button>
          ) : null}

          {currentSubStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="ml-auto px-8 py-3 border-2 transition-all font-light text-sm uppercase tracking-wide"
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
              Next →
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="ml-auto px-8 py-3 border-2 transition-all font-light text-sm uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: '#D89E28',
                borderColor: '#D89E28',
                color: 'white',
                letterSpacing: '0.1em'
              }}
              onMouseEnter={(e) => {
                if (!submitting) {
                  e.currentTarget.style.backgroundColor = '#C28E23';
                  e.currentTarget.style.borderColor = '#C28E23';
                }
              }}
              onMouseLeave={(e) => {
                if (!submitting) {
                  e.currentTarget.style.backgroundColor = '#D89E28';
                  e.currentTarget.style.borderColor = '#D89E28';
                }
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Property'}
            </button>
          )}
        </div>
      </form>
      </div>
    </div>
  );
}
