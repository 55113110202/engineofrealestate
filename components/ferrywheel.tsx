"use client"

import { PropertyTypeRotator } from "@/components/property-type-rotator"

export function Ferrywheel() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-full h-full">
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <PropertyTypeRotator />
        </div>

        {/* Golden Orbit Ring - Decorative orbit path */}
        <div
          className="absolute top-1/2 left-1/2 w-[280px] h-[280px] md:w-[425px] md:h-[425px] lg:w-[442px] lg:h-[442px] rounded-full border border-[#D89E28]/20 pointer-events-none"
          style={{ transform: 'translate(-50%, -50%)' }}
        />

        {/* Golden Orbit Circles - Decorative orbit markers */}
        <div
          className="absolute top-1/2 left-1/2 w-[280px] h-[280px] md:w-[425px] md:h-[425px] lg:w-[442px] lg:h-[442px] animate-orbit transition-all duration-500 [--orbit-radius:-140px] md:[--orbit-radius:-187px] lg:[--orbit-radius:-170px] will-change-transform pointer-events-none"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Golden orbit circles at different positions */}
          {[0, 60, 120, 180, 240, 300].map((angle, index) => (
            <div
              key={index}
              className="absolute top-1/2 left-1/2 w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 rounded-full border-2 border-[#D89E28]/40"
              style={{
                transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(var(--orbit-radius))`,
                background: 'radial-gradient(circle, rgba(216, 158, 40, 0.3) 0%, transparent 70%)'
              }}
            />
          ))}
        </div>

        {/* Orbiting Service Circles - 6 circles orbiting around center */}
        <div
          className="absolute top-1/2 left-1/2 w-[280px] h-[280px] md:w-[425px] md:h-[425px] lg:w-[442px] lg:h-[442px] animate-orbit transition-all duration-500 [--orbit-radius:-140px] md:[--orbit-radius:-187px] lg:[--orbit-radius:-170px] will-change-transform"
          style={{ transformOrigin: 'center center' }}
        >
          {/* Tenancy Management - 0° (top) */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(0deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-0 will-change-transform">
              Tenancy Management
            </div>
          </div>

          {/* Maintenance & Painting - 60° */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(60deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-60 will-change-transform">
              Maintenance & Painting
            </div>
          </div>

          {/* Legal & Contracts - 120° */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(120deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-120 will-change-transform">
              Legal & Contracts
            </div>
          </div>

          {/* Compliance Checks - 180° (bottom) */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(180deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-180 will-change-transform">
              Compliance Checks
            </div>
          </div>

          {/* Property Inspections - 240° */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(240deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-240 will-change-transform">
              Property Inspections
            </div>
          </div>

          {/* Guardian Support – First Line of Contact - 300° */}
          <div
            className="absolute top-1/2 left-1/2 w-24 h-24 md:w-[108.8px] md:h-[108.8px] lg:w-[108.8px] lg:h-[108.8px] rounded-full bg-white flex items-center justify-center text-black font-light text-[10px] md:text-sm lg:text-sm text-center px-2 leading-tight transition-all duration-500 antialiased"
            style={{
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
              transform: 'translate(-50%, -50%) rotate(300deg) translateY(var(--orbit-radius))'
            }}>
            <div className="animate-counter-rotate-300 will-change-transform">
              Guardian Support – First Line of Contact
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

