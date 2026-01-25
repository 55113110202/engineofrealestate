'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { 
  Home, 
  Search, 
  Scale, 
  Building2, 
  Globe, 
  MessageCircle, 
  FileText, 
  ArrowRight,
  ArrowLeft,
  Upload,
  X,
  Users,
  Star,
  Award
} from 'lucide-react';
import { compressImage, uploadToCloudinary } from '@/lib/cloudinary';
import RichTextEditor from '@/components/fields/RichTextEditor';

type ServiceType = 
  | 'looking_to_buy'
  | 'looking_to_rent'
  | 'legal_service'
  | 'property_management'
  | 'nri_services'
  | 'consultation'
  | 'documentation_services'
  | 'property_to_sell'
  | 'property_to_rent';

interface ServiceOption {
  id: ServiceType;
  title: string;
  description: string;
  icon: any;
  color: string;
}

export default function ReachUsPage() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [googleRatingData, setGoogleRatingData] = useState({ rating: 4.8, reviewCount: 195 });

  useEffect(() => {
    import('@/lib/google-rating').then(({ getGoogleRating }) => {
      getGoogleRating().then((data) => {
        setGoogleRatingData(data);
      });
    });
  }, []);

  // Scroll to top when step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentStep]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form data
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpRequestId, setOtpRequestId] = useState('');
  const [timer, setTimer] = useState(0);
  const [requirementDescription, setRequirementDescription] = useState('');
  const [propertyDescription, setPropertyDescription] = useState('');
  const [propertyAddress, setPropertyAddress] = useState('');
  const [propertyPhotos, setPropertyPhotos] = useState<string[]>([]);
  const [uploadingPhotos, setUploadingPhotos] = useState(false);

  const services: ServiceOption[] = [
    {
      id: 'looking_to_buy',
      title: 'I am looking for property to Buy',
      description: 'Find your dream property',
      icon: Home,
      color: '#D89E28',
    },
    {
      id: 'looking_to_rent',
      title: 'I am looking for property to Rent',
      description: 'Rent your ideal space',
      icon: Search,
      color: '#2d2d2d',
    },
    {
      id: 'legal_service',
      title: 'I am looking for legal service',
      description: 'Property legal assistance',
      icon: Scale,
      color: '#4A90E2',
    },
    {
      id: 'property_management',
      title: 'I am Looking for Property Management services',
      description: 'Professional management solutions',
      icon: Building2,
      color: '#10B981',
    },
    {
      id: 'nri_services',
      title: 'I am NRI',
      description: 'Specialized services for NRIs',
      icon: Globe,
      color: '#8B5CF6',
    },
    {
      id: 'consultation',
      title: 'I need consultation',
      description: 'Expert property consultation',
      icon: MessageCircle,
      color: '#F59E0B',
    },
    {
      id: 'documentation_services',
      title: 'I need Documentation Services',
      description: 'Property documentation help',
      icon: FileText,
      color: '#EF4444',
    },
    {
      id: 'property_to_sell',
      title: 'I have a property to Sell',
      description: 'List your property for sale',
      icon: Home,
      color: '#D89E28',
    },
    {
      id: 'property_to_rent',
      title: 'I have a property to Rent',
      description: 'List your property for rent',
      icon: Search,
      color: '#2d2d2d',
    },
  ];


  const handleSendOTP = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError('');
    setLoading(true);

    if (!name.trim() || name.trim().length < 3) {
      setError('Name must be at least 3 characters');
      setLoading(false);
      return;
    }

    const cleanMobile = mobileNumber.replace(/\D/g, '');
    const isInternational = countryCode !== '+91';
    
    // Validate based on country code
    if (countryCode === '+91') {
      if (cleanMobile.length !== 10) {
        setError('Please enter a valid 10-digit Indian mobile number');
        setLoading(false);
        return;
      }
      // Additional check: Indian mobile numbers typically start with 6-9
      if (!/^[6-9]/.test(cleanMobile)) {
        setError('Indian mobile numbers should start with 6, 7, 8, or 9');
        setLoading(false);
        return;
      }
    } else if (cleanMobile.length < 7 || cleanMobile.length > 15) {
      setError('Please enter a valid mobile number');
      setLoading(false);
      return;
    }

    // International numbers can proceed without CAPTCHA

    try {
      const response = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: name.trim(), 
          mobile: countryCode === '+91' ? cleanMobile : `${countryCode}${cleanMobile}`,
          email: email.trim()
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOtpRequestId(data.requestId);
        setError('');
        
        // If OTP is not required (international numbers), skip OTP step
        if (data.requiresOTP === false) {
          setOtpVerified(true);
          setCurrentStep(3); // Move directly to service selection step
        } else {
          // Indian numbers require OTP verification
          setTimer(60);
          startTimer();
          setCurrentStep(2); // Move to OTP verification step
        }
      } else {
        const errorMessage = data.error || data.message || 'Failed to send OTP';
        setError(errorMessage);
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    setError('');
    setLoading(true);

    if (!/^\d{6}$/.test(otpCode)) {
      setError('OTP must be 6 digits');
      setLoading(false);
      return;
    }

    const cleanMobile = mobileNumber.replace(/\D/g, '');

    try {
      const response = await fetch('/api/verify-otp-service-seeker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          mobile: cleanMobile,
          email: email.trim(),
          otp: otpCode,
          reqId: otpRequestId,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOtpVerified(true);
        setError('');
        setCurrentStep(3); // Move to service selection step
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

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const maxFiles = 17;
    const remainingSlots = maxFiles - propertyPhotos.length;
    const filesToProcess = files.slice(0, remainingSlots);

    if (filesToProcess.length === 0) {
      setError('Maximum 15 photos recommended (hard cap 17)');
      return;
    }

    setUploadingPhotos(true);
    setError('');

    // Create preview images for all files
    const previewUrls = filesToProcess.map(file => URL.createObjectURL(file));
    const previewPhotos = [...propertyPhotos, ...previewUrls];
    setPropertyPhotos(previewPhotos);

    try {
      // Upload all files simultaneously with compression and webp conversion
      const uploadPromises = filesToProcess.map(async (file, index) => {
        const previewUrl = previewUrls[index];
        try {
          // Compress and convert to webp (handled by compressImage)
          const compressedFile = await compressImage(file);
          // Upload to Cloudinary
          const url = await uploadToCloudinary(compressedFile);
          
          // Replace preview URL with actual uploaded URL
          setPropertyPhotos(prev => 
            prev.map(photo => photo === previewUrl ? url : photo)
          );
          
          // Revoke the preview URL to free memory
          URL.revokeObjectURL(previewUrl);
          
          return url;
        } catch (err) {
          // Remove failed preview
          setPropertyPhotos(prev => prev.filter(photo => photo !== previewUrl));
          URL.revokeObjectURL(previewUrl);
          throw err;
        }
      });

      // Wait for all uploads to complete
      await Promise.all(uploadPromises);
    } catch (err: any) {
      setError('Failed to upload some photos. Please try again.');
      console.error('Photo upload error:', err);
    } finally {
      setUploadingPhotos(false);
      // Clear file input
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const removePhoto = (index: number) => {
    const urlToRemove = propertyPhotos[index];
    // Revoke object URL if it's a preview
    if (urlToRemove.startsWith('blob:')) {
      URL.revokeObjectURL(urlToRemove);
    }
    setPropertyPhotos(propertyPhotos.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    // Validate requirement description only for non-property services
    if (selectedService !== 'property_to_sell' && selectedService !== 'property_to_rent') {
      if (!requirementDescription.trim()) {
        setError('Please describe your requirement');
        setLoading(false);
        return;
      }
    }

    // Validate property fields if needed
    if (selectedService === 'property_to_sell' || selectedService === 'property_to_rent') {
      if (!propertyDescription.trim() || !propertyAddress.trim()) {
        setError('Property description and address are required');
        setLoading(false);
        return;
      }
    }

    try {
      const cleanMobile = mobileNumber.replace(/\D/g, '');
      // For international numbers, include country code; for Indian, just the 10 digits
      const formattedMobile = countryCode === '+91' ? cleanMobile : `${countryCode}${cleanMobile}`;
      
      // Filter out preview URLs (blob:) and keep only uploaded Cloudinary URLs
      const photoUrls: string[] = propertyPhotos.filter(url => !url.startsWith('blob:'));

      const payload = {
        name: name.trim(),
        mobile_number: formattedMobile,
        email: email.trim(),
        otp_code: otpCode,
        otp_verified: otpVerified,
        selected_service: selectedService,
        requirement_description: requirementDescription.trim(),
        property_description: selectedService === 'property_to_sell' || selectedService === 'property_to_rent' 
          ? propertyDescription.trim() 
          : '',
        property_address: selectedService === 'property_to_sell' || selectedService === 'property_to_rent' 
          ? propertyAddress.trim() 
          : '',
        property_photos: selectedService === 'property_to_sell' || selectedService === 'property_to_rent' 
          ? photoUrls 
          : [],
      };

      console.log('[Reach Us] Submitting payload:', payload);

      const response = await fetch('/api/service-seeker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

       console.log('[Reach Us] API Response:', { status: response.ok, data });

       if (response.ok && data.success) {
         setSuccess(true);
         setError('');
         // Reset form after 3 seconds
         setTimeout(() => {
           setCurrentStep(1);
           setSelectedService(null);
           setName('');
           setCountryCode('+91');
           setMobileNumber('');
           setEmail('');
           setOtpCode('');
           setOtpVerified(false);
           setOtpRequestId('');
           setRequirementDescription('');
           setPropertyDescription('');
           setPropertyAddress('');
           setPropertyPhotos([]);
           setSuccess(false);
         }, 3000);
       } else {
         console.error('[Reach Us] Validation/API Error:', data);
         console.error('[Reach Us] Error Details:', JSON.stringify(data.details, null, 2));
         const errorMessage = data.error || data.message || 'Failed to submit request';
         let details = '';
         if (data.details) {
           const detailsArray = Object.entries(data.details)
             .map(([key, value]) => `${key}: ${value}`)
             .join(' | ');
           details = ` - ${detailsArray}`;
         }
         setError(errorMessage + details);
       }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                Your Information
              </h2>
              <p className="text-gray-300 text-sm uppercase tracking-wider mb-4">
                We need a few details to get started
              </p>
              <motion.div 
                className="h-px w-24 bg-[#D89E28] mx-auto"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 96, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              ></motion.div>
            </div>
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors text-gray-900"
                  placeholder="Enter your full name"
                  required
                  minLength={3}
                />
              </div>
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Mobile Number
                </label>
                <div className="flex gap-2 w-full">
                  <select
                    value={countryCode}
                  onChange={(e) => {
                    setCountryCode(e.target.value);
                  }}
                  className="px-2 sm:px-3 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors text-gray-900 flex-shrink-0"
                  style={{ minWidth: '80px', maxWidth: '120px' }}
                >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+65">🇸🇬 +65</option>
                    <option value="+61">🇦🇺 +61</option>
                    <option value="+86">🇨🇳 +86</option>
                    <option value="+81">🇯🇵 +81</option>
                    <option value="+82">🇰🇷 +82</option>
                    <option value="+33">🇫🇷 +33</option>
                    <option value="+49">🇩🇪 +49</option>
                    <option value="+39">🇮🇹 +39</option>
                    <option value="+34">🇪🇸 +34</option>
                    <option value="+31">🇳🇱 +31</option>
                    <option value="+46">🇸🇪 +46</option>
                    <option value="+47">🇳🇴 +47</option>
                    <option value="+41">🇨🇭 +41</option>
                    <option value="+32">🇧🇪 +32</option>
                    <option value="+351">🇵🇹 +351</option>
                    <option value="+353">🇮🇪 +353</option>
                    <option value="+358">🇫🇮 +358</option>
                    <option value="+45">🇩🇰 +45</option>
                    <option value="+64">🇳🇿 +64</option>
                    <option value="+27">🇿🇦 +27</option>
                    <option value="+55">🇧🇷 +55</option>
                    <option value="+52">🇲🇽 +52</option>
                    <option value="+54">🇦🇷 +54</option>
                    <option value="+60">🇲🇾 +60</option>
                    <option value="+66">🇹🇭 +66</option>
                    <option value="+62">🇮🇩 +62</option>
                    <option value="+63">🇵🇭 +63</option>
                    <option value="+84">🇻🇳 +84</option>
                    <option value="+92">🇵🇰 +92</option>
                    <option value="+880">🇧🇩 +880</option>
                    <option value="+94">🇱🇰 +94</option>
                    <option value="+977">🇳🇵 +977</option>
                    <option value="+95">🇲🇲 +95</option>
                    <option value="+20">🇪🇬 +20</option>
                    <option value="+234">🇳🇬 +234</option>
                    <option value="+254">🇰🇪 +254</option>
                    <option value="+212">🇲🇦 +212</option>
                    <option value="+233">🇬🇭 +233</option>
                    <option value="+256">🇺🇬 +256</option>
                    <option value="+255">🇹🇿 +255</option>
                    <option value="+250">🇷🇼 +250</option>
                    <option value="+251">🇪🇹 +251</option>
                    <option value="+260">🇿🇲 +260</option>
                    <option value="+263">🇿🇼 +263</option>
                    <option value="+264">🇳🇦 +264</option>
                    <option value="+265">🇲🇼 +265</option>
                    <option value="+267">🇧🇼 +267</option>
                    <option value="+268">🇸🇿 +268</option>
                    <option value="+269">🇰🇲 +269</option>
                    <option value="+290">🇸🇭 +290</option>
                    <option value="+291">🇪🇷 +291</option>
                    <option value="+297">🇦🇼 +297</option>
                    <option value="+298">🇫🇴 +298</option>
                    <option value="+299">🇬🇱 +299</option>
                    <option value="+350">🇬🇮 +350</option>
                    <option value="+351">🇵🇹 +351</option>
                    <option value="+352">🇱🇺 +352</option>
                    <option value="+353">🇮🇪 +353</option>
                    <option value="+354">🇮🇸 +354</option>
                    <option value="+355">🇦🇱 +355</option>
                    <option value="+356">🇲🇹 +356</option>
                    <option value="+357">🇨🇾 +357</option>
                    <option value="+358">🇫🇮 +358</option>
                    <option value="+359">🇧🇬 +359</option>
                    <option value="+370">🇱🇹 +370</option>
                    <option value="+371">🇱🇻 +371</option>
                    <option value="+372">🇪🇪 +372</option>
                    <option value="+373">🇲🇩 +373</option>
                    <option value="+374">🇦🇲 +374</option>
                    <option value="+375">🇧🇾 +375</option>
                    <option value="+376">🇦🇩 +376</option>
                    <option value="+377">🇲🇨 +377</option>
                    <option value="+378">🇸🇲 +378</option>
                    <option value="+380">🇺🇦 +380</option>
                    <option value="+381">🇷🇸 +381</option>
                    <option value="+382">🇲🇪 +382</option>
                    <option value="+383">🇽🇰 +383</option>
                    <option value="+385">🇭🇷 +385</option>
                    <option value="+386">🇸🇮 +386</option>
                    <option value="+387">🇧🇦 +387</option>
                    <option value="+389">🇲🇰 +389</option>
                    <option value="+420">🇨🇿 +420</option>
                    <option value="+421">🇸🇰 +421</option>
                    <option value="+423">🇱🇮 +423</option>
                    <option value="+500">🇫🇰 +500</option>
                    <option value="+501">🇧🇿 +501</option>
                    <option value="+502">🇬🇹 +502</option>
                    <option value="+503">🇸🇻 +503</option>
                    <option value="+504">🇭🇳 +504</option>
                    <option value="+505">🇳🇮 +505</option>
                    <option value="+506">🇨🇷 +506</option>
                    <option value="+507">🇵🇦 +507</option>
                    <option value="+508">🇵🇲 +508</option>
                    <option value="+509">🇭🇹 +509</option>
                    <option value="+590">🇬🇵 +590</option>
                    <option value="+591">🇧🇴 +591</option>
                    <option value="+592">🇬🇾 +592</option>
                    <option value="+593">🇪🇨 +593</option>
                    <option value="+594">🇬🇫 +594</option>
                    <option value="+595">🇵🇾 +595</option>
                    <option value="+596">🇲🇶 +596</option>
                    <option value="+597">🇸🇷 +597</option>
                    <option value="+598">🇺🇾 +598</option>
                    <option value="+599">🇧🇶 +599</option>
                    <option value="+670">🇹🇱 +670</option>
                    <option value="+672">🇦🇶 +672</option>
                    <option value="+673">🇧🇳 +673</option>
                    <option value="+674">🇳🇷 +674</option>
                    <option value="+675">🇵🇬 +675</option>
                    <option value="+676">🇹🇴 +676</option>
                    <option value="+677">🇸🇧 +677</option>
                    <option value="+678">🇻🇺 +678</option>
                    <option value="+679">🇫🇯 +679</option>
                    <option value="+680">🇵🇼 +680</option>
                    <option value="+681">🇼🇫 +681</option>
                    <option value="+682">🇨🇰 +682</option>
                    <option value="+683">🇳🇺 +683</option>
                    <option value="+685">🇼🇸 +685</option>
                    <option value="+686">🇰🇮 +686</option>
                    <option value="+687">🇳🇨 +687</option>
                    <option value="+688">🇹🇻 +688</option>
                    <option value="+689">🇵🇫 +689</option>
                    <option value="+690">🇹🇰 +690</option>
                    <option value="+691">🇫🇲 +691</option>
                    <option value="+692">🇲🇭 +692</option>
                    <option value="+850">🇰🇵 +850</option>
                    <option value="+852">🇭🇰 +852</option>
                    <option value="+853">🇲🇴 +853</option>
                    <option value="+855">🇰🇭 +855</option>
                    <option value="+856">🇱🇦 +856</option>
                    <option value="+880">🇧🇩 +880</option>
                    <option value="+886">🇹🇼 +886</option>
                    <option value="+960">🇲🇻 +960</option>
                    <option value="+961">🇱🇧 +961</option>
                    <option value="+962">🇯🇴 +962</option>
                    <option value="+963">🇸🇾 +963</option>
                    <option value="+964">🇮🇶 +964</option>
                    <option value="+965">🇰🇼 +965</option>
                    <option value="+966">🇸🇦 +966</option>
                    <option value="+967">🇾🇪 +967</option>
                    <option value="+968">🇴🇲 +968</option>
                    <option value="+970">🇵🇸 +970</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+972">🇮🇱 +972</option>
                    <option value="+973">🇧🇭 +973</option>
                    <option value="+974">🇶🇦 +974</option>
                    <option value="+975">🇧🇹 +975</option>
                    <option value="+976">🇲🇳 +976</option>
                    <option value="+977">🇳🇵 +977</option>
                    <option value="+992">🇹🇯 +992</option>
                    <option value="+993">🇹🇲 +993</option>
                    <option value="+994">🇦🇿 +994</option>
                    <option value="+995">🇬🇪 +995</option>
                    <option value="+996">🇰🇬 +996</option>
                    <option value="+998">🇺🇿 +998</option>
                  </select>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      const maxLength = countryCode === '+91' ? 10 : 15;
                      setMobileNumber(value.slice(0, maxLength));
                    }}
                    className="flex-1 min-w-0 px-3 sm:px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors text-gray-900"
                    placeholder="Enter mobile number"
                    required
                    maxLength={15}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors text-gray-900"
                  placeholder="your@email.com"
                />
              </div>
              
              <button
                type="submit"
                disabled={loading || name.trim().length < 3 || (countryCode === '+91' ? mobileNumber.length !== 10 : mobileNumber.length < 7)}
                className="w-full px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading 
                  ? (countryCode === '+91' ? 'Sending OTP...' : 'Submitting...')
                  : (countryCode === '+91' ? 'Send OTP' : 'Submit')
                }
              </button>
              
            </form>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-3 md:p-4">
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  {/* Happy Clients */}
                  <div className="text-center">
                    <div className="flex justify-center mb-1.5">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D89E28]/10 flex items-center justify-center">
                        <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D89E28]" />
                      </div>
                    </div>
                    <div className="text-lg md:text-xl font-light mb-0.5 text-white">
                      1500+
                    </div>
                    <div className="text-[10px] md:text-xs font-light uppercase tracking-wide text-white">
                      Happy Clients
                    </div>
                  </div>

                  {/* Google Reviews */}
                  <div className="text-center">
                    <div className="flex justify-center mb-1.5">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D89E28]/10 flex items-center justify-center">
                        <Star className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D89E28]" />
                      </div>
                    </div>
                    <div className="flex items-center justify-center gap-0.5 mb-0.5">
                      <span className="text-lg md:text-xl font-light text-white">{googleRatingData.rating}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-2 h-2 md:w-2.5 md:h-2.5 text-[#D89E28]" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                    </div>
                    <div className="text-[10px] md:text-xs font-light uppercase tracking-wide text-white">
                      {googleRatingData.reviewCount}+ Reviews
                    </div>
                  </div>

                  {/* Years Experience */}
                  <div className="text-center">
                    <div className="flex justify-center mb-1.5">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#D89E28]/10 flex items-center justify-center">
                        <Award className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D89E28]" />
                      </div>
                    </div>
                    <div className="text-lg md:text-xl font-light mb-0.5 text-white">
                      15+
                    </div>
                    <div className="text-[10px] md:text-xs font-light uppercase tracking-wide text-white">
                      Years Experience
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        );

      case 2:
        return (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center mb-5">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                Verify OTP
              </h2>
              <p className="text-gray-300 text-sm uppercase tracking-wider">
                Enter the 6-digit code sent to {mobileNumber}
              </p>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  OTP Code
                </label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors text-center text-2xl tracking-widest"
                  placeholder="000000"
                  maxLength={6}
                />
              </div>
              {timer > 0 && (
                <p className="text-gray-300 text-sm text-center">
                  Resend OTP in {timer}s
                </p>
              )}
              {timer === 0 && (
                <button
                  onClick={handleSendOTP}
                  className="w-full text-white text-sm underline hover:no-underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
              >
                <ArrowLeft className="w-4 h-4 inline mr-2" />
                Back
              </button>
              <button
                onClick={handleVerifyOTP}
                disabled={loading || otpCode.length !== 6}
                className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center mb-4">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                Select Your Service
              </h2>
              <p className="text-gray-300 text-sm uppercase tracking-wider">
                How can we help you?
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Service Type
                </label>
                <select
                  value={selectedService || ''}
                  onChange={(e) => setSelectedService(e.target.value as ServiceType)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors"
                >
                  <option value="">Select a service...</option>
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
              >
                <ArrowLeft className="w-4 h-4 inline mr-2" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                disabled={!selectedService}
                className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ArrowRight className="w-4 h-4 inline ml-2" />
              </button>
            </div>
          </div>
        );

      case 4:
        // For property services: Property Description
        // For other services: Requirement Description
        if (selectedService === 'property_to_sell' || selectedService === 'property_to_rent') {
          return (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-4">
                <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                  Property Description
                </h2>
                <p className="text-gray-300 text-sm uppercase tracking-wider">
                  Tell us about your property
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                    Property Description
                  </label>
                  <RichTextEditor
                    value={propertyDescription}
                    onChange={setPropertyDescription}
                    placeholder="Describe your property (features, specs, etc.)..."
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-2" />
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(5)}
                  disabled={!propertyDescription.trim()}
                  className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="w-4 h-4 inline ml-2" />
                </button>
              </div>
            </div>
          );
        } else {
          // For other services: Requirement Description
          return (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-center mb-4">
                <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                  Your Requirement
                </h2>
                <p className="text-gray-300 text-sm uppercase tracking-wider">
                  Tell us more about what you need
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                    Requirement Description
                  </label>
                  <textarea
                    value={requirementDescription}
                    onChange={(e) => setRequirementDescription(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors min-h-[120px] resize-none text-gray-900"
                    placeholder="Describe your requirement in detail..."
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
                >
                  <ArrowLeft className="w-4 h-4 inline mr-2" />
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !requirementDescription.trim()}
                  className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </button>
              </div>
            </div>
          );
        }

      case 5:
        // Property Address (only for property services)
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-4">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                Property Address
              </h2>
              <p className="text-gray-300 text-sm uppercase tracking-wider">
                Where is your property located?
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Property Address
                </label>
                <textarea
                  value={propertyAddress}
                  onChange={(e) => setPropertyAddress(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:border-[#D89E28] transition-colors min-h-[80px] resize-none text-gray-900"
                  placeholder="Enter full property address..."
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(4)}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
              >
                <ArrowLeft className="w-4 h-4 inline mr-2" />
                Back
              </button>
              <button
                onClick={() => setCurrentStep(6)}
                disabled={!propertyAddress.trim()}
                className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ArrowRight className="w-4 h-4 inline ml-2" />
              </button>
            </div>
          </div>
        );

      case 6:
        // Property Photos (only for property services)
        return (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center mb-4">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-2">
                Property Photos
              </h2>
              <p className="text-gray-300 text-sm uppercase tracking-wider">
                Upload photos of your property (up to 15 photos)
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm mb-2 uppercase tracking-wider">
                  Property Photos
                </label>
                <div className="space-y-4">
                  {/* Photo Gallery */}
                  {propertyPhotos.length > 0 && (
                    <div className="grid grid-cols-3 gap-4">
                      {propertyPhotos.map((url, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={url}
                            alt={`Property ${index + 1}`}
                            className="w-full h-32 object-cover rounded"
                          />
                          {url.startsWith('blob:') && (
                            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded">
                              <div className="text-white text-xs">Uploading...</div>
                            </div>
                          )}
                          <button
                            onClick={() => removePhoto(index)}
                            disabled={uploadingPhotos}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Upload Button */}
                  {propertyPhotos.length < 15 && (
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="hidden"
                        id="photo-upload"
                        disabled={uploadingPhotos}
                      />
                      <label
                        htmlFor="photo-upload"
                        className={`flex flex-col items-center justify-center w-full px-4 py-6 bg-white border-2 border-dashed border-gray-300 cursor-pointer hover:border-[#D89E28] transition-colors ${
                          uploadingPhotos ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        <Upload className="w-8 h-8 mb-2 text-gray-600" />
                        <span className="text-sm text-gray-600 mb-1">
                          {uploadingPhotos ? 'Uploading...' : 'Click to select photos'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {propertyPhotos.length}/15 photos • Images will be compressed and converted to WebP
                        </span>
                      </label>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentStep(5)}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#2d2d2d] transition-colors uppercase tracking-wider text-sm"
              >
                <ArrowLeft className="w-4 h-4 inline mr-2" />
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading || !propertyDescription.trim() || !propertyAddress.trim()}
                className="flex-1 px-6 py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-colors uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full" style={{ backgroundColor: '#2d2d2d' }}>
      <Header />
      
      <section className={`flex items-start justify-center pb-4 px-4 relative overflow-hidden min-h-screen ${success ? 'pt-32 md:pt-40' : 'pt-24 md:pt-32'}`} style={{ 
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
        </div>

        <div className="max-w-6xl mx-auto relative z-10 w-full">
          {/* Success Message */}
          {success && (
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
                      Request Submitted Successfully!
                    </h2>
                    <p
                      className="text-xs md:text-base font-light uppercase tracking-widest"
                      style={{
                        color: '#666666',
                        letterSpacing: '0.15em'
                      }}
                    >
                      Your request has been submitted for review
                    </p>
                    <p
                      className="text-xs md:text-sm font-light"
                      style={{
                        color: '#666666',
                        lineHeight: '1.8'
                      }}
                    >
                      Our team will contact you soon to complete the process.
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
                      HOME
                    </button>
                    <button
                      onClick={() => window.location.href = '/list-property'}
                      className="px-6 md:px-8 py-2.5 md:py-3 border-2 border-[#E5E5E5] bg-white text-[#2d2d2d] font-light text-xs md:text-sm uppercase tracking-wide hover:border-[#D89E28] hover:bg-[#D89E28]/10 transition-all"
                      style={{
                        letterSpacing: '0.1em'
                      }}
                    >
                      List your Property
                    </button>
                    <button
                      onClick={() => window.location.href = '/properties'}
                      className="px-6 md:px-8 py-2.5 md:py-3 border-2 border-[#E5E5E5] bg-white text-[#2d2d2d] font-light text-xs md:text-sm uppercase tracking-wide hover:border-[#D89E28] hover:bg-[#D89E28]/10 transition-all"
                      style={{
                        letterSpacing: '0.1em'
                      }}
                    >
                      Search Property
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-2 p-4 bg-red-500 text-white text-center">
              <p className="text-sm">{error}</p>
              </div>
            )}

          {/* Form Steps */}
          {!success && renderStep()}

          {/* Progress Indicator */}
          {!success && (
            <div className={`${currentStep === 2 ? 'mt-5' : 'mt-4'} flex justify-center items-center gap-2`}>
              {(() => {
                const maxSteps = (selectedService === 'property_to_sell' || selectedService === 'property_to_rent') ? 6 : 4;
                return Array.from({ length: maxSteps }, (_, i) => i + 1).map((step) => (
                  <div
                    key={step}
                    className={`w-2 h-2 rounded-full transition-all ${
                      step <= currentStep ? 'bg-[#D89E28]' : 'bg-gray-600'
                    }`}
                  />
                ));
              })()}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
