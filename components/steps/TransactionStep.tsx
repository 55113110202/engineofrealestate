interface TransactionStepProps {
  category: string;
  onSelect: (type: 'sale' | 'rent' | 'lease') => void;
  onBack?: () => void;
}

export default function TransactionStep({ category, onSelect, onBack }: TransactionStepProps) {
  // Commercial only has Sale and Rent, no Lease
  const showLease = category !== 'commercial';
  
  const transactionTypes = [
    {
      id: 'sale',
      label: 'For Sale',
      description: 'Sell your property',
      icon: '💰',
      color: '#D89E28',
    },
    {
      id: 'rent',
      label: 'For Rent',
      description: 'Rent out your property',
      icon: '🔑',
      color: '#D89E28',
    },
    ...(showLease ? [{
      id: 'lease',
      label: 'For Lease',
      description: 'Lease your property',
      icon: '📄',
      color: '#D89E28',
    }] : []),
  ];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Swiss Design Header */}
      <div className="text-center mb-4">
        <div className="inline-block mb-4">
          <div className="w-16 h-0.5 bg-[#D89E28] mx-auto"></div>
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
          Transaction Type
        </h2>
        <p 
          className="text-xs sm:text-sm font-light tracking-wide uppercase"
          style={{ 
            color: 'white',
            letterSpacing: '0.1em'
          }}
        >
          Choose how you want to transact
        </p>
      </div>

      {/* Back Button - Swiss Minimalist */}
      {onBack && (
        <div className="mb-4">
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
      <div className={`grid grid-cols-2 ${showLease ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-3 md:gap-4 max-w-md md:max-w-xl mx-auto`}>
        {transactionTypes.map((type, index) => (
          <button
            key={type.id}
            onClick={() => onSelect(type.id as 'sale' | 'rent' | 'lease')}
            className={`group relative bg-white border-2 transition-all duration-300 text-left p-3 md:p-4 flex flex-col h-40 md:h-44 ${
              showLease && index === 2 ? 'col-span-2 md:col-span-1 max-w-[calc(50%-0.375rem)] mx-auto md:max-w-none' : ''
            }`}
            style={{
              borderColor: '#E5E5E5',
              transform: 'translateY(0)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = type.color;
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = `0 16px 48px 0 ${type.color}20`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E5E5E5';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Swiss Design Number */}
            <div 
              className="absolute top-2 right-2 text-2xl md:text-3xl font-light opacity-5 transition-opacity group-hover:opacity-8"
              style={{ 
                color: type.color,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                lineHeight: '1'
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </div>

            {/* Icon Container */}
            <div className="mb-2 md:mb-3 flex-shrink-0">
              <div 
                className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center text-3xl md:text-4xl transition-transform duration-300 group-hover:scale-105"
              >
                {type.icon}
              </div>
            </div>

            {/* Title - Swiss Typography */}
            <h3 
              className="text-base md:text-lg font-light mb-1 tracking-tight flex-shrink-0"
              style={{ 
                color: '#2d2d2d',
                letterSpacing: '-0.02em',
                lineHeight: '1.2',
                fontWeight: 300
              }}
            >
              {type.label}
            </h3>

            {/* Description - Swiss Typography */}
            <p 
              className="text-xs font-light leading-relaxed mb-2 flex-grow"
              style={{ 
                color: '#666666',
                letterSpacing: '0.02em',
                lineHeight: '1.6'
              }}
            >
              {type.description}
            </p>

            {/* Swiss Design Indicator Line */}
            <div 
              className="h-0.5 transition-all duration-300 mb-1 flex-shrink-0"
              style={{
                backgroundColor: type.color,
                width: '32px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.width = '100%';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.width = '48px';
              }}
            />

            {/* Hover Arrow - Swiss Minimalist */}
            <div 
              className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
              style={{ color: type.color }}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
                className="transform group-hover:translate-x-1 transition-transform duration-300"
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
