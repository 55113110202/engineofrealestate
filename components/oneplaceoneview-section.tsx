"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

const buttons = [
  "Log my service ticket",
  "Track my service ticket",
  "My property marketing (sell/rent)",
  "Search properties - my options",
  "My properties, my tenants",
  "My Property Insights",
]

// Decent colors for each button
const buttonColors = [
  "#D89E28", // Gold/Orange for Log My Service Request
  "#4A90E2", // Blue for Track My Services Request
  "#9B59B6", // Purple for My Property Marketing efforts
  "#27AE60", // Green for Search Property - My options
  "#E74C3C", // Red for My Properties - My Tenants
  "#3498DB", // Light Blue for Track My Property Values
]

// Content to display in laptop screen for each button
const screenContent = [
  {
    title: "Submit service requests online through a single, centralized service catalog"
  },
  {
    title: "Track service request progress online with a single, consolidated status view"
  },
  {
    title: "Dashboard to track marketing activities, track prospects, progress, responses and related insights"
  },
  {
    title: "Property search dashboard: refine requirements, consult, and review recommended options in one unified view."
  },
  {
    title: "Unified tenant dashboard: tenants, contracts, renewals, and terms in one place for better tenant insights."
  },
  {
    title: "Property fitment report with data insights, market assessment, guidance values, and more."
  }
]

export function OnePlaceOneViewSection() {
  const [activeButton, setActiveButton] = useState<number>(0)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const [hoveredButtonIndex, setHoveredButtonIndex] = useState<number | null>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Auto-rotation effect
  useEffect(() => {
    if (isAutoRotating) {
      intervalRef.current = setInterval(() => {
        setActiveButton((prev) => (prev + 1) % buttons.length)
      }, 3000) // Rotate every 3 seconds
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoRotating])

  // Handle button click - stop auto-rotation and set active button
  const handleButtonClick = (index: number) => {
    setIsAutoRotating(false)
    setActiveButton(index)
  }

  // Handle button hover - temporarily show hovered button
  const handleButtonHover = (index: number, e: React.MouseEvent<HTMLButtonElement>) => {
    setHoveredButtonIndex(index)
    e.currentTarget.style.borderColor = buttonColors[index]
    e.currentTarget.style.boxShadow = `0 0 25px ${buttonColors[index]}99`
  }

  const handleButtonLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHoveredButtonIndex(null)
    e.currentTarget.style.borderColor = '#e5e7eb'
    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
  }

  // Determine which button to display (hover takes priority, then active)
  const displayButton = hoveredButtonIndex !== null ? hoveredButtonIndex : activeButton

  return (
    <section className="pt-4 pb-4 md:pt-6 md:pb-6 relative overflow-hidden bg-white">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute w-64 h-64 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '50%', right: '20%', animationDuration: '12s', animationDelay: '4s' }} />
        <div className="absolute w-80 h-80 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #F4D03F 0%, transparent 70%)', top: '70%', left: '30%', animationDuration: '14s', animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-4 md:mb-6">
          <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
            realty service ecosystem
          </span>
        </div>
        {/* Logo */}
        <div className="flex justify-center mb-4 md:mb-6">
          <img
            src="/oneplaceoneview (1).png"
            alt="One Place One View"
            className="h-12 md:h-16 lg:h-20 w-auto object-contain mx-auto"
          />
        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 mb-6 md:mb-8">
          {buttons.map((button, index) => (
            <button
              key={index}
              className="w-full h-12 sm:h-14 md:h-16 flex items-center justify-center px-2 sm:px-3 md:px-4 rounded-full text-[10px] sm:text-xs md:text-sm font-light transition-colors shadow-lg leading-tight text-center"
              style={{
                backgroundColor: 'white',
                color: '#44444E',
                border: activeButton === index ? `2px solid ${buttonColors[index]}` : '2px solid #e5e7eb',
                boxShadow: activeButton === index ? `0 0 25px ${buttonColors[index]}99` : '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
              }}
              onClick={() => handleButtonClick(index)}
              onMouseEnter={(e) => handleButtonHover(index, e)}
              onMouseLeave={handleButtonLeave}
            >
              {button}
            </button>
          ))}
        </div>

        {/* MacBook Container */}
        <div className="macbook-container">
          <div className="macbook-screen">
            <div
              className="macbook-viewport flex flex-col items-center text-center justify-center p-3 sm:p-4 md:p-6 lg:p-8 text-white"
              style={{
                backgroundColor: buttonColors[displayButton],
                transition: 'background-color 0.5s ease',
              }}
            >
              <div className="w-full space-y-1 sm:space-y-1.5 md:space-y-2">
                {screenContent[displayButton].title && (
                  <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-light mb-0.5 sm:mb-1 leading-tight">
                    {screenContent[displayButton].title}
                  </h3>
                )}
              </div>
            </div>
          </div>
          <div className="macbook-base"></div>
          <div className="macbook-notch"></div>
        </div>

        {/* Text Section Below Laptop */}
        <div className="mt-6 md:mt-8 text-center">
          <p className="text-sm sm:text-base md:text-lg font-light text-neutral-600 leading-relaxed mb-4 md:mb-6">
            Unified Realty Services – Platform as a Service
          </p>
          <a
            href="https://opov.perealtors.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 md:px-8 py-2.5 md:py-3 bg-[#D89E28] text-white hover:bg-[#C28E23] transition-all duration-300 uppercase tracking-wide font-light text-xs md:text-sm border-2 border-[#D89E28] hover:border-[#C28E23]"
            style={{ letterSpacing: '0.1em', borderRadius: '0', WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
          >
            Visit Platform
          </a>
        </div>
      </div>
    </section>
  )
}

