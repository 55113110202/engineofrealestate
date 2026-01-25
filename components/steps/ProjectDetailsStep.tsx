'use client';

import { useState } from 'react';
import TagsInput from '../fields/TagsInput';
import ImageUpload from '../fields/ImageUpload';
import RichTextEditor from '../fields/RichTextEditor';
import { compressImage, uploadToCloudinary } from '@/lib/cloudinary';

interface ProjectDetailsStepProps {
  ownerData: {
    name: string;
    mobile: string;
    email: string;
    userId: string;
    pincode?: string;
  };
  onSubmit: (data: Record<string, any>) => void;
  onBack?: () => void;
  submitting?: boolean;
}

const PROJECT_TYPE_OPTIONS = [
  'Premium Apartment',
  'Medium Apartment',
  'Basic Apartment with basic Amenities',
  'Gated Villa with Amenities',
  'Plotted Villa projects',
];

const AMENITY_SUGGESTIONS = [
  'Swimming Pool', 'Gymnasium', 'Clubhouse', 'Landscaped Gardens',
  'Children Play Area', 'Jogging Track', 'Security', 'Power Backup',
  'Lift', 'Parking', 'Rain Water Harvesting', 'Solar Power',
  'Gated Community', '24/7 Security', 'CCTV Surveillance',
];

const USP_SUGGESTIONS = [
  'Premium Location', 'Excellent Connectivity', 'Modern Architecture',
  'RERA Approved', 'Bank Loan Available', 'Ready to Move',
  'High ROI', 'Prime Location', 'Quality Construction', 'Reputed Builder',
];

export default function ProjectDetailsStep({
  ownerData,
  onSubmit,
  onBack,
  submitting = false,
}: ProjectDetailsStepProps) {
  const [projectFormData, setProjectFormData] = useState<Record<string, any>>({
    title: '',
    short_address: '',
    photos: [],
    youtube_link: '',
    usps: [],
    pincode: ownerData.pincode || '',
    area: '',
    amenities: [],
    is_avaialble_immediately: 'Yes',
    availability_date: '',
    floor_plan: '',
    gated_community: 'Yes',
    project_name: '',
    project_type: '',
    google_location: '',
    description: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isUploadingFloorPlan, setIsUploadingFloorPlan] = useState(false);
  const [activeSubStep, setActiveSubStep] = useState(1);

  const subStepCount = 4;

  const validateCurrentStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!projectFormData.title?.trim()) newErrors.title = 'Title is required';
      if (!projectFormData.short_address?.trim()) newErrors.short_address = 'Short address is required';
      if (!projectFormData.pincode?.trim()) newErrors.pincode = 'Pincode is required';
      if (!projectFormData.area?.trim()) newErrors.area = 'Area is required';
    }

    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const goToNextStep = () => {
    if (validateCurrentStep(activeSubStep)) {
      if (activeSubStep < subStepCount) {
        setActiveSubStep(activeSubStep + 1);
      } else {
        submitProjectForm();
      }
    }
  };

  const goToPrevStep = () => {
    if (activeSubStep > 1) {
      setActiveSubStep(activeSubStep - 1);
    } else if (onBack) {
      onBack();
    }
  };

  const onFloorPlanUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingFloorPlan(true);
    setFormErrors((prev) => ({ ...prev, floor_plan: '' }));

    try {
      const compressedFile = await compressImage(file);
      const url = await uploadToCloudinary(compressedFile);
      setProjectFormData((prev) => ({ ...prev, floor_plan: url }));
    } catch (err: any) {
      setFormErrors((prev) => ({ ...prev, floor_plan: 'Failed to upload floor plan' }));
    } finally {
      setIsUploadingFloorPlan(false);
    }
  };

  const submitProjectForm = () => {
    if (!validateCurrentStep(4)) return;

    const submitData = {
      ...projectFormData,
      photos: projectFormData.photos.join(','),
    };

    onSubmit(submitData);
  };

  const setFieldValue = (field: string, value: any) => {
    setProjectFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const inputClasses = "w-full px-4 py-2.5 bg-white border-2 border-[#E5E5E5] focus:outline-none focus:border-[#D89E28] transition-colors text-[#2d2d2d] placeholder:text-[#999999] font-light text-sm";
  const labelClasses = "block text-xs mb-2 uppercase tracking-wide font-light";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Indicator */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 flex-1 mr-4">
          {Array.from({ length: subStepCount }).map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 transition-all ${
                index + 1 <= activeSubStep ? 'bg-[#D89E28]' : 'bg-[#E5E5E5]'
              }`}
            />
          ))}
        </div>
        <span className="text-xs font-light" style={{ color: '#EEEEEE' }}>
          Step {activeSubStep} of {subStepCount}
        </span>
      </div>

      {/* Step 1: Basic Information */}
      {activeSubStep === 1 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl md:text-2xl font-light mb-2" style={{ color: 'white' }}>
              Basic Information
            </h2>
            <p className="text-xs font-light" style={{ color: '#EEEEEE' }}>
              Enter project details
            </p>
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Project Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={projectFormData.title}
              onChange={(e) => setFieldValue('title', e.target.value)}
              placeholder="e.g., Premium Residential Project"
              className={inputClasses}
              style={{ borderRadius: '0' }}
            />
            {formErrors.title && <p className="mt-1 text-xs text-red-400">{formErrors.title}</p>}
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Short Address <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={projectFormData.short_address}
              onChange={(e) => setFieldValue('short_address', e.target.value)}
              placeholder="e.g., Whitefield, Bangalore"
              className={inputClasses}
              style={{ borderRadius: '0' }}
            />
            {formErrors.short_address && <p className="mt-1 text-xs text-red-400">{formErrors.short_address}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClasses} style={{ color: '#EEEEEE' }}>
                Pincode <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={projectFormData.pincode}
                onChange={(e) => setFieldValue('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="560001"
                className={inputClasses}
                style={{ borderRadius: '0' }}
                maxLength={6}
              />
              {formErrors.pincode && <p className="mt-1 text-xs text-red-400">{formErrors.pincode}</p>}
            </div>

            <div>
              <label className={labelClasses} style={{ color: '#EEEEEE' }}>
                Area <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={projectFormData.area}
                onChange={(e) => setFieldValue('area', e.target.value)}
                placeholder="e.g., Whitefield"
                className={inputClasses}
                style={{ borderRadius: '0' }}
              />
              {formErrors.area && <p className="mt-1 text-xs text-red-400">{formErrors.area}</p>}
            </div>
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Google Location Link (Optional)
            </label>
            <input
              type="url"
              value={projectFormData.google_location}
              onChange={(e) => setFieldValue('google_location', e.target.value)}
              placeholder="https://maps.google.com/..."
              className={inputClasses}
              style={{ borderRadius: '0' }}
            />
          </div>
        </div>
      )}

      {/* Step 2: Media & USPs */}
      {activeSubStep === 2 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl md:text-2xl font-light mb-2" style={{ color: 'white' }}>
              Media & USPs
            </h2>
            <p className="text-xs font-light" style={{ color: '#EEEEEE' }}>
              Add photos and highlights (Optional)
            </p>
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Project Photos (Max 15)
            </label>
            <ImageUpload
              value={projectFormData.photos}
              onChange={(urls) => setFieldValue('photos', urls)}
              maxFiles={17}
            />
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              YouTube Link
            </label>
            <input
              type="url"
              value={projectFormData.youtube_link}
              onChange={(e) => setFieldValue('youtube_link', e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className={inputClasses}
              style={{ borderRadius: '0' }}
            />
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Unique Selling Points
            </label>
            <TagsInput
              value={projectFormData.usps}
              onChange={(tags) => setFieldValue('usps', tags)}
              suggestions={USP_SUGGESTIONS}
              placeholder="Add USPs"
            />
          </div>
        </div>
      )}

      {/* Step 3: Amenities & Availability */}
      {activeSubStep === 3 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl md:text-2xl font-light mb-2" style={{ color: 'white' }}>
              Amenities & Availability
            </h2>
            <p className="text-xs font-light" style={{ color: '#EEEEEE' }}>
              List amenities (Optional)
            </p>
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Amenities
            </label>
            <TagsInput
              value={projectFormData.amenities}
              onChange={(tags) => setFieldValue('amenities', tags)}
              suggestions={AMENITY_SUGGESTIONS}
              placeholder="Add amenities"
            />
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Available Immediately?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="Yes"
                  checked={projectFormData.is_avaialble_immediately === 'Yes'}
                  onChange={(e) => {
                    setFieldValue('is_avaialble_immediately', e.target.value);
                    setFieldValue('availability_date', '');
                  }}
                  className="mr-2 accent-[#D89E28]"
                />
                <span className="text-sm font-light" style={{ color: '#EEEEEE' }}>Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="No"
                  checked={projectFormData.is_avaialble_immediately === 'No'}
                  onChange={(e) => setFieldValue('is_avaialble_immediately', e.target.value)}
                  className="mr-2 accent-[#D89E28]"
                />
                <span className="text-sm font-light" style={{ color: '#EEEEEE' }}>No</span>
              </label>
            </div>
          </div>

          {projectFormData.is_avaialble_immediately === 'No' && (
            <div>
              <label className={labelClasses} style={{ color: '#EEEEEE' }}>
                Availability Date
              </label>
              <input
                type="date"
                value={projectFormData.availability_date}
                onChange={(e) => setFieldValue('availability_date', e.target.value)}
                className={inputClasses}
                style={{ borderRadius: '0' }}
              />
            </div>
          )}

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Floor Plan (Single Image)
            </label>
            <div className="border-2 border-dashed border-[#E5E5E5] p-4 text-center bg-white">
              {projectFormData.floor_plan ? (
                <div className="space-y-3">
                  <img
                    src={projectFormData.floor_plan}
                    alt="Floor plan"
                    className="max-w-full h-auto max-h-48 mx-auto"
                  />
                  <button
                    type="button"
                    onClick={() => setFieldValue('floor_plan', '')}
                    className="text-xs text-red-500 hover:text-red-700 font-light"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onFloorPlanUpload}
                    disabled={isUploadingFloorPlan}
                    className="hidden"
                    id="floor-plan-input"
                  />
                  <label
                    htmlFor="floor-plan-input"
                    className="cursor-pointer inline-block px-4 py-2 bg-[#D89E28] text-white text-sm font-light uppercase tracking-wide hover:bg-[#C28E23] transition-colors"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {isUploadingFloorPlan ? 'Uploading...' : 'Upload Floor Plan'}
                  </label>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Project Details */}
      {activeSubStep === 4 && (
        <div className="space-y-4">
          <div className="text-center mb-4">
            <h2 className="text-xl md:text-2xl font-light mb-2" style={{ color: 'white' }}>
              Project Details
            </h2>
            <p className="text-xs font-light" style={{ color: '#EEEEEE' }}>
              Final details (Optional)
            </p>
          </div>

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Gated Community?
            </label>
            <div className="flex gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="Yes"
                  checked={projectFormData.gated_community === 'Yes'}
                  onChange={(e) => setFieldValue('gated_community', e.target.value)}
                  className="mr-2 accent-[#D89E28]"
                />
                <span className="text-sm font-light" style={{ color: '#EEEEEE' }}>Yes</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="No"
                  checked={projectFormData.gated_community === 'No'}
                  onChange={(e) => {
                    setFieldValue('gated_community', e.target.value);
                    setFieldValue('project_name', '');
                    setFieldValue('project_type', '');
                  }}
                  className="mr-2 accent-[#D89E28]"
                />
                <span className="text-sm font-light" style={{ color: '#EEEEEE' }}>No</span>
              </label>
            </div>
          </div>

          {projectFormData.gated_community === 'Yes' && (
            <>
              <div>
                <label className={labelClasses} style={{ color: '#EEEEEE' }}>
                  Project Name
                </label>
                <input
                  type="text"
                  value={projectFormData.project_name}
                  onChange={(e) => setFieldValue('project_name', e.target.value)}
                  placeholder="e.g., Prestige Sunrise Heights"
                  className={inputClasses}
                  style={{ borderRadius: '0' }}
                />
              </div>

              <div>
                <label className={labelClasses} style={{ color: '#EEEEEE' }}>
                  Project Type
                </label>
                <select
                  value={projectFormData.project_type}
                  onChange={(e) => setFieldValue('project_type', e.target.value)}
                  className={inputClasses}
                  style={{ borderRadius: '0' }}
                >
                  <option value="">Select Project Type</option>
                  {PROJECT_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div>
            <label className={labelClasses} style={{ color: '#EEEEEE' }}>
              Project Description
            </label>
            <RichTextEditor
              value={projectFormData.description || ''}
              onChange={(value) => setFieldValue('description', value)}
              placeholder="Describe the project - amenities, builder reputation, completion status, nearby landmarks, etc."
              maxLength={2000}
            />
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 border-t-2 border-[#E5E5E5]/30">
        <button
          type="button"
          onClick={goToPrevStep}
          className="text-xs uppercase tracking-wide font-light transition-opacity hover:opacity-70 flex items-center gap-2"
          style={{ color: '#EEEEEE', letterSpacing: '0.1em' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {activeSubStep === 1 ? 'Back' : 'Previous'}
        </button>
        <button
          type="button"
          onClick={goToNextStep}
          disabled={submitting}
          className="px-6 py-2.5 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-all uppercase tracking-wide font-light text-sm disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[#D89E28] hover:border-[#C28E23]"
          style={{ letterSpacing: '0.1em', borderRadius: '0' }}
        >
          {submitting
            ? 'Submitting...'
            : activeSubStep === subStepCount
            ? 'Submit Project'
            : 'Next'}
        </button>
      </div>
    </div>
  );
}
