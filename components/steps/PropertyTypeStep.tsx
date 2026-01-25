interface PropertyTypeStepProps {
  category: 'residential' | 'commercial' | 'agricultural' | 'industrial' | 'project';
  transactionType: 'sale' | 'rent' | 'lease';
  onSelect: (propertyType: string) => void;
  onBack?: () => void;
}

const PROPERTY_TYPES = {
  residential: [
    { value: 'builderfloor', label: 'Builder Floor', icon: '🏗️', desc: 'Floor in builder project' },
    { value: 'house', label: 'House/Independent', icon: '🏠', desc: 'Standalone house' },
    { value: 'flat', label: 'Flat/Apartment', icon: '🏢', desc: 'Apartment in building' },
    { value: 'site', label: 'Site/Plot', icon: '📐', desc: 'Residential plot' },
  ],
  commercial: [
    { value: 'shop', label: 'Shop', icon: '🏪', desc: 'Commercial shop' },
    { value: 'showroom', label: 'Showroom', icon: '🏬', desc: 'Commercial showroom' },
    { value: 'officespace', label: 'Office Space', icon: '🏢', desc: 'Office space' },
    { value: 'space', label: 'Space', icon: '📦', desc: 'Commercial space' },
    { value: 'building', label: 'Building', icon: '🏛️', desc: 'Commercial building' },
    { value: 'industrialbuilding', label: 'Industrial Building', icon: '🏭', desc: 'Industrial building' },
    { value: 'land', label: 'Land', icon: '🌍', desc: 'Commercial land' },
    { value: 'site', label: 'Site/Plot', icon: '📐', desc: 'Commercial plot' },
    { value: 'business', label: 'Business', icon: '💼', desc: 'Running business' },
  ],
  agricultural: [
    { value: 'land', label: 'Land', icon: '🌾', desc: 'Agricultural land' },
  ],
  industrial: [
    { value: 'site', label: 'Industrial Site', icon: '🏭', desc: 'Industrial plot' },
  ],
  project: [
    { value: 'residential', label: 'Residential Project', icon: '🏘️', desc: 'Residential project' },
  ],
};

export default function PropertyTypeStep({ category, transactionType, onSelect, onBack }: PropertyTypeStepProps) {
  let propertyTypes = PROPERTY_TYPES[category];

  // Filter property types based on transaction type (only if transaction type is already selected)
  if (transactionType && category === 'residential') {
    if (transactionType === 'sale') {
      // For sale: Remove builder floor (only for rent/lease), keep site
      propertyTypes = propertyTypes.filter(type => type.value !== 'builderfloor');
    } else {
      // For rent/lease: Remove site (only for sale), keep builder floor
      propertyTypes = propertyTypes.filter(type => type.value !== 'site');
    }
  }
  
  if (transactionType && category === 'commercial') {
    if (transactionType === 'rent') {
      // For rent: Remove site and business (only sale)
      propertyTypes = propertyTypes.filter(type => type.value !== 'site' && type.value !== 'business');
    } else if (transactionType === 'sale') {
      // For sale: Remove showroom, officespace, space, industrialbuilding, land (only rent)
      propertyTypes = propertyTypes.filter(type => 
        type.value !== 'showroom' && 
        type.value !== 'officespace' && 
        type.value !== 'space' && 
        type.value !== 'industrialbuilding' &&
        type.value !== 'land'
      );
    }
  }

  // Calculate grid columns based on number of items
  const getGridCols = () => {
    if (propertyTypes.length === 1) return 'md:grid-cols-1';
    if (propertyTypes.length === 2) return 'md:grid-cols-2';
    if (propertyTypes.length <= 4) return 'md:grid-cols-2';
    if (propertyTypes.length <= 6) return 'md:grid-cols-3';
    return 'md:grid-cols-3';
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Swiss Design Header */}
      <div className="text-center mb-4">
        <div className="inline-block mb-4">
          <div className="w-16 h-0.5 bg-[#D89E28] mx-auto mb-3"></div>
        </div>
        <h2 
          className="text-2xl sm:text-3xl md:text-4xl font-light tracking-tight mb-3"
          style={{ 
            color: 'white',
            letterSpacing: '-0.02em',
            fontWeight: 300,
            lineHeight: '1.2'
          }}
        >
          Select Property Type
        </h2>
        <p 
          className="text-xs font-light tracking-wide uppercase"
          style={{ 
            color: 'white',
            letterSpacing: '0.1em'
          }}
        >
          {category.toUpperCase()} • {transactionType.toUpperCase()}
        </p>
      </div>

      {/* Back Button - Swiss Minimalist */}
      {onBack && (
        <div className="mb-6">
          <button
            onClick={onBack}
            className="text-xs uppercase tracking-widest font-light transition-opacity hover:opacity-70 flex items-center gap-2"
            style={{ 
              color: 'white',
              letterSpacing: '0.15em'
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        </div>
      )}

      {/* Swiss Design Grid */}
      <div className={`grid grid-cols-2 ${getGridCols()} gap-3 md:gap-5 max-w-md md:max-w-2xl mx-auto`}>
        {propertyTypes.map((type, index) => (
          <button
            key={type.value}
            onClick={() => onSelect(type.value)}
            className="group relative bg-white border-2 transition-all duration-300 text-left p-3 md:p-5 flex flex-col h-36 sm:h-40 md:h-56"
            style={{
              borderColor: '#E5E5E5',
              transform: 'translateY(0)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#D89E28';
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 40px 0 rgba(216, 158, 40, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E5E5E5';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Swiss Design Number */}
            <div 
              className="absolute top-2 right-2 text-2xl md:text-4xl font-light opacity-5 transition-opacity group-hover:opacity-10"
              style={{ 
                color: '#D89E28',
                fontFamily: 'system-ui, -apple-system, sans-serif'
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </div>

            {/* Icon/Emoji Container */}
            <div className="mb-2 md:mb-4 flex-shrink-0">
              <div 
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: '#D89E2815',
                }}
              >
                {type.icon}
              </div>
            </div>

            {/* Title - Swiss Typography */}
            <h3 
              className="text-sm sm:text-base md:text-xl font-light mb-1 md:mb-2 tracking-tight flex-shrink-0"
              style={{ 
                color: '#2d2d2d',
                letterSpacing: '-0.01em',
                lineHeight: '1.2'
              }}
            >
              {type.label}
            </h3>

            {/* Description - Swiss Typography */}
            <p 
              className="text-[10px] sm:text-xs md:text-sm font-light leading-snug mb-1 md:mb-2 flex-grow"
              style={{ 
                color: '#666666',
                letterSpacing: '0.01em',
              }}
            >
              {type.desc}
            </p>

            {/* Swiss Design Indicator Line */}
            <div 
              className="h-0.5 transition-all duration-300 mb-1 md:mb-2 flex-shrink-0"
              style={{
                backgroundColor: '#D89E28',
                width: '32px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.width = '100%';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.width = '32px';
              }}
            />

            {/* Hover Arrow - Swiss Minimalist */}
            <div 
              className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
              style={{ color: '#D89E28' }}
            >
              <svg 
                className="w-[18px] h-[18px] md:w-6 md:h-6 transform group-hover:translate-x-1 transition-transform"
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
