
interface CategoryStepProps {
  onSelect: (category: 'residential' | 'commercial' | 'agricultural' | 'industrial' | 'project') => void;
  onBack?: () => void;
  showProject?: boolean;
}

type CategoryId = 'residential' | 'commercial' | 'agricultural' | 'industrial' | 'project';

export default function CategoryStep({ onSelect, onBack, showProject = false }: CategoryStepProps) {
  const categories: Array<{
    id: CategoryId;
    label: string;
    description: string;
    image: string;
    color: string;
  }> = [
    {
      id: 'residential' as const,
      label: 'Residential',
      description: 'Houses, Flats, Apartments',
      image: '/residential.svg',
      color: '#D89E28',
    },
    {
      id: 'commercial' as const,
      label: 'Commercial',
      description: 'Shops, Buildings, Offices',
      image: '/commercial.svg',
      color: '#2d2d2d',
    },
    {
      id: 'agricultural' as const,
      label: 'Agricultural',
      description: 'Farm Land, Agricultural Land',
      image: '/agricultural.svg',
      color: '#4A90E2',
    },
    {
      id: 'industrial' as const,
      label: 'Industrial',
      description: 'Industrial Sites',
      image: '/industrial.svg',
      color: '#8B5CF6',
    },
    ...(showProject ? [{
      id: 'project' as const,
      label: 'Project',
      description: 'Real Estate Projects',
      image: '/projects1.webp',
      color: '#EC4899',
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
          What type of property?
        </h2>
        <p 
          className="text-xs sm:text-sm font-light tracking-wide uppercase px-2"
          style={{ 
            color: 'white',
            letterSpacing: '0.1em'
          }}
        >
          Select the category
        </p>
      </div>

      {/* Back Button - Swiss Minimalist */}
      {onBack && (
        <div className="mb-4">
          <button
            onClick={onBack}
            className="text-xs uppercase tracking-widest font-light transition-opacity hover:opacity-70 flex items-center gap-3"
            style={{ 
              color: 'white',
              letterSpacing: '0.2em'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Back</span>
          </button>
        </div>
      )}

      {/* Swiss Design Grid - Square Cards */}
      <div className={`grid grid-cols-2 ${categories.length <= 2 ? 'md:grid-cols-2' : categories.length <= 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-3 md:gap-4 max-w-md md:max-w-xl mx-auto`}>
        {categories.map((category, index) => (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className="group relative bg-white border-2 transition-all duration-300 text-left p-3 md:p-4 flex flex-col h-36 sm:h-40 md:h-44"
            style={{
              borderColor: '#E5E5E5',
              transform: 'translateY(0)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = category.color;
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = `0 16px 48px 0 ${category.color}20`;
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
                color: category.color,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                lineHeight: '1'
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </div>

            {/* Icon/Image Container */}
            <div className="mb-2 md:mb-3 flex-shrink-0">
              <div 
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              >
                <img
                  src={category.image}
                  alt={category.label}
                  className="object-contain w-full h-full"
                  style={{ filter: 'none' }}
                />
              </div>
            </div>

            {/* Title - Swiss Typography */}
            <h3 
              className="text-sm sm:text-base md:text-lg font-light mb-1 tracking-tight flex-shrink-0"
              style={{ 
                color: '#2d2d2d',
                letterSpacing: '-0.02em',
                lineHeight: '1.2',
                fontWeight: 300
              }}
            >
              {category.label}
            </h3>

            {/* Description - Swiss Typography */}
            <p 
              className="text-[10px] sm:text-xs font-light leading-snug mb-1 flex-grow"
              style={{ 
                color: '#666666',
                letterSpacing: '0.01em',
              }}
            >
              {category.description}
            </p>

            {/* Swiss Design Indicator Line */}
            <div 
              className="h-0.5 transition-all duration-300 mb-1 flex-shrink-0"
              style={{
                backgroundColor: category.color,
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
              style={{ color: category.color }}
            >
              <svg 
                width="18" 
                height="18" 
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
