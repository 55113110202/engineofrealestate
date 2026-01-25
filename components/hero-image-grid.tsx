export function HeroImageGrid() {
  return (
    <section className="flex items-center justify-center px-4 py-4 md:px-4 md:py-8 relative">
      {/* Mobile: 2x2 Grid */}
      <div className="grid grid-cols-2 gap-6 md:hidden relative z-10 w-full max-w-[480px]">
        {/* Residential */}
        <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-amber-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/residential.svg"
            alt="Residential properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-xs font-light mt-2 whitespace-nowrap relative z-10 text-[#2d2d2d]">Residential</span>
        </div>

        {/* Commercial */}
        <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-blue-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/commercial.svg"
            alt="Commercial properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-xs font-light mt-2 whitespace-nowrap relative z-10 text-[#2d2d2d]">Commercial</span>
        </div>

        {/* Agricultural */}
        <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-emerald-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/agricultural.svg"
            alt="Agricultural properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-xs font-light mt-2 whitespace-nowrap relative z-10 text-[#2d2d2d]">Agricultural</span>
        </div>

        {/* Industrial */}
        <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-rose-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/industrial.svg"
            alt="Industrial properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-xs font-light mt-2 whitespace-nowrap relative z-10 text-[#2d2d2d]">Industrial</span>
        </div>
      </div>

      {/* Desktop/Tablet: Horizontal Row */}
      <div className="hidden md:flex items-center justify-center relative z-10 gap-0">
        {/* Residential */}
        <div className="w-56 h-56 aspect-square rounded-3xl overflow-hidden shadow-xl flex-shrink-0 border border-amber-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/residential.svg"
            alt="Residential properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-sm font-light mt-1 whitespace-nowrap relative z-10 text-[#2d2d2d]">Residential</span>
        </div>

        {/* Commercial */}
        <div className="w-56 h-56 aspect-square rounded-3xl overflow-hidden shadow-xl flex-shrink-0 translate-y-8 border border-blue-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/commercial.svg"
            alt="Commercial properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-sm font-light mt-1 whitespace-nowrap relative z-10 text-[#2d2d2d]">Commercial</span>
        </div>

        {/* Agricultural */}
        <div className="w-56 h-56 aspect-square rounded-3xl overflow-hidden shadow-xl flex-shrink-0 border border-emerald-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/agricultural.svg"
            alt="Agricultural properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-sm font-light mt-1 whitespace-nowrap relative z-10 text-[#2d2d2d]">Agricultural</span>
        </div>

        {/* Industrial */}
        <div className="w-56 h-56 aspect-square rounded-3xl overflow-hidden shadow-xl flex-shrink-0 translate-y-8 border border-rose-300/50 flex flex-col items-center justify-center p-4 relative">
          {/* Glassmorphism background */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
          <img
            src="/industrial.svg"
            alt="Industrial properties"
            width={200}
            height={200}
            className="w-full h-full object-contain relative z-10"
          />
          <span className="text-sm font-light mt-1 whitespace-nowrap relative z-10 text-[#2d2d2d]">Industrial</span>
        </div>
      </div>
    </section>
  )
}
