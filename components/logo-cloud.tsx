'use client';

export function LogoCloud() {
  const partners = [
    { name: "Partner 1", logo: "/partners/cl1.png" },
    { name: "Partner 2", logo: "/partners/cl2.png" },
    { name: "Partner 3", logo: "/partners/cl3.png" },
    { name: "Partner 4", logo: "/partners/cl4.png" },
    { name: "Partner 5", logo: "/partners/cl5.png" },
    // Duplicate for seamless loop
    { name: "Partner 1", logo: "/partners/cl1.png" },
    { name: "Partner 2", logo: "/partners/cl2.png" },
    { name: "Partner 3", logo: "/partners/cl3.png" },
    { name: "Partner 4", logo: "/partners/cl4.png" },
    { name: "Partner 5", logo: "/partners/cl5.png" },
  ];

  return (
    <div className="pt-[26.4px] pb-[26.4px] md:pt-[35.2px] md:pb-[35.2px] overflow-hidden border-y border-orange-100" style={{ backgroundColor: '#F9FAFB' }}>
      <div className="max-w-[1100px] mx-auto px-6">
        <div className="flex justify-center mb-6 md:mb-8">
          <span className='inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 gap-1 uppercase' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
            Partners & Associations
          </span>
        </div>

        <div className="relative flex overflow-x-hidden py-2">
          <div className="flex animate-marquee whitespace-nowrap">
            {partners.map((partner, index) => (
              <div
                key={`partner-1-${index}`}
                className="mx-8 md:mx-10 flex items-center justify-center bg-white px-4 py-3 rounded-lg shadow-sm border border-orange-100 hover:shadow-md transition-shadow min-w-[180px] h-[72px]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  width={140}
                  height={60}
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap py-2">
            {partners.map((partner, index) => (
              <div
                key={`partner-2-${index}`}
                className="mx-8 md:mx-10 flex items-center justify-center bg-white px-4 py-3 rounded-lg shadow-sm border border-orange-100 hover:shadow-md transition-shadow min-w-[180px] h-[72px]"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  width={140}
                  height={60}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
