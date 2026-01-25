"use client"

import { useState, useEffect } from "react"

const sourcingServices = [
  { name: "Requirement Profiling", angle: 0 },
  { name: "Market Research", angle: 60 },
  { name: "Off-Market Deals", angle: 120 },
  { name: "Due Diligence", angle: 180 },
  { name: "Site Visits", angle: 240 },
  { name: "Negotiation Support", angle: 300 },
]

export function SourcingAnimation() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sourcingServices.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative min-h-[300px] md:min-h-[600px] flex items-center justify-center">
      <div className="relative w-full h-full">
        {/* Central Magnifying Glass */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="relative w-24 h-24 md:w-40 md:h-40 lg:w-48 lg:h-48 animate-zoom-in-out">
            {/* Glass Circle */}
            <div className="absolute inset-0 rounded-full border-4 border-[#D89E28] bg-white/95 backdrop-blur-sm flex items-center justify-center"
              style={{ boxShadow: '0 8px 32px 0 rgba(216, 158, 40, 0.4)' }}>
              <div className="w-3/4 h-3/4 rounded-full border-2 border-[#D89E28]/30"></div>
              {/* Search Icon */}
              <svg className="absolute w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-[#D89E28]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Pulsing Rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-48 h-48 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] rounded-full border border-[#D89E28]/20 animate-pulse"></div>
        </div>

        {/* Service Cards Orbiting */}
        <div className="absolute top-1/2 left-1/2 w-[280px] h-[280px] md:w-[600px] md:h-[600px] lg:w-[700px] lg:h-[700px] animate-spin-slow -translate-x-1/2 -translate-y-1/2">
          {sourcingServices.map((service, index) => {
            // Radius: 120px for mobile (280px container), 200px for desktop (600px+ container)
            const angle = (service.angle * Math.PI) / 180
            // Use CSS calc with responsive values - mobile uses smaller radius
            const radiusMobile = 120
            const radiusDesktop = 200
            const xMobile = Math.cos(angle) * radiusMobile
            const yMobile = Math.sin(angle) * radiusMobile
            const xDesktop = Math.cos(angle) * radiusDesktop
            const yDesktop = Math.sin(angle) * radiusDesktop
            const isActive = index === activeIndex

            return (
              <div
                key={index}
                className="absolute transition-all duration-500 sourcing-card"
                style={{
                  transform: 'translate(-50%, -50%)',
                  zIndex: isActive ? 30 : 10,
                  '--x-mobile': `${xMobile}px`,
                  '--y-mobile': `${yMobile}px`,
                  '--x-desktop': `${xDesktop}px`,
                  '--y-desktop': `${yDesktop}px`,
                } as React.CSSProperties & { 
                  '--x-mobile': string; 
                  '--y-mobile': string;
                  '--x-desktop': string; 
                  '--y-desktop': string;
                }}
              >
                <div
                  className={`w-20 h-20 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-xl md:rounded-2xl bg-white flex items-center justify-center text-center px-2 md:px-3 transition-all duration-500 ${
                    isActive ? 'scale-110 shadow-2xl border-2 border-[#D89E28]' : 'scale-100 shadow-lg border border-gray-200'
                  }`}
                  style={{
                    boxShadow: isActive 
                      ? '0 12px 40px 0 rgba(216, 158, 40, 0.4)' 
                      : '0 4px 16px 0 rgba(0, 0, 0, 0.2)',
                  }}
                >
                  <div className="animate-counter-rotate-slow will-change-transform">
                    <p className={`text-[8px] md:text-xs lg:text-sm font-medium leading-tight ${
                      isActive ? 'text-[#D89E28]' : 'text-gray-700'
                    }`}>
                      {service.name}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Connecting Lines (subtle) */}
        <svg 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] md:w-[600px] md:h-[600px] lg:w-[700px] lg:h-[700px] pointer-events-none opacity-20"
          viewBox="0 0 280 280"
          preserveAspectRatio="xMidYMid meet"
        >
          {sourcingServices.map((service, index) => {
            const radius = 90 // Smaller radius for mobile
            const angle = (service.angle * Math.PI) / 180
            const x = Math.cos(angle) * radius + 140
            const y = Math.sin(angle) * radius + 140
            return (
              <line
                key={index}
                x1="140"
                y1="140"
                x2={x}
                y2={y}
                stroke="#D89E28"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            )
          })}
        </svg>
      </div>
    </div>
  )
}

