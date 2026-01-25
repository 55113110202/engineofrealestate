"use client"

import { useState, useEffect } from "react"

const sourcingServices = [
  { name: "Requirement Profiling", position: "top-left", angle: -45 },
  { name: "Market Research", position: "middle-left", angle: 180 },
  { name: "Off-Market Deals", position: "bottom-left", angle: 45 },
  { name: "Due Diligence", position: "top-right", angle: -135 },
  { name: "Site Visits", position: "middle-right", angle: 0 },
  { name: "Negotiation Support", position: "bottom-right", angle: 135 },
]

const getPositionStyles = (position: string) => {
  switch (position) {
    case "top-left":
      return { top: "10%", left: "3%", arrowClass: "arrow-top-left" }
    case "middle-left":
      return { top: "50%", left: "1%", arrowClass: "arrow-middle-left", transform: "translateY(-50%)" }
    case "bottom-left":
      return { bottom: "10%", left: "3%", arrowClass: "arrow-bottom-left" }
    case "top-right":
      return { top: "10%", right: "3%", arrowClass: "arrow-top-right" }
    case "middle-right":
      return { top: "50%", right: "1%", arrowClass: "arrow-middle-right", transform: "translateY(-50%)" }
    case "bottom-right":
      return { bottom: "10%", right: "3%", arrowClass: "arrow-bottom-right" }
    default:
      return {}
  }
}

export function SourcingDiagramAnimation() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sourcingServices.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  // Circle properties - using viewBox coordinates
  // Mobile: w-24 (96px) = radius 48px, Desktop: w-48 (192px) = radius 96px
  const centerX = 400 // Container center X in viewBox
  const centerY = 300 // Container center Y in viewBox

  const getBoxPosition = (position: string, isMobile: boolean = false) => {
    // Mobile: w-28 (112px) h-18 (72px), Desktop: w-32 (128px) h-20 (80px)
    const boxWidth = isMobile ? 112 : 128
    const boxHeight = isMobile ? 72 : 80
    // Container is 800x600 in viewBox
    const containerWidth = 800
    const containerHeight = 600
    
    switch (position) {
      case "top-left":
        // 3% from left, 10% from top
        return { x: containerWidth * 0.03 + boxWidth / 2, y: containerHeight * 0.10 + boxHeight / 2 }
      case "middle-left":
        // Mobile: 1% from left, Desktop: 3% from left, 50% from top
        return { x: containerWidth * (isMobile ? 0.01 : 0.03) + boxWidth / 2, y: containerHeight * 0.50 }
      case "bottom-left":
        // 3% from left, 90% from top (10% from bottom)
        return { x: containerWidth * 0.03 + boxWidth / 2, y: containerHeight * 0.90 - boxHeight / 2 }
      case "top-right":
        // 3% from right, 10% from top
        return { x: containerWidth * 0.97 - boxWidth / 2, y: containerHeight * 0.10 + boxHeight / 2 }
      case "middle-right":
        // Mobile: 1% from right, Desktop: 3% from right, 50% from top
        return { x: containerWidth * (isMobile ? 0.99 : 0.97) - boxWidth / 2, y: containerHeight * 0.50 }
      case "bottom-right":
        // 3% from right, 90% from top (10% from bottom)
        return { x: containerWidth * 0.97 - boxWidth / 2, y: containerHeight * 0.90 - boxHeight / 2 }
      default:
        return { x: 0, y: 0 }
    }
  }

  const getCircleIntersection = (boxX: number, boxY: number, radius: number) => {
    const dx = centerX - boxX
    const dy = centerY - boxY
    const distance = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx)
    
    // Calculate intersection point on circle
    const intersectX = centerX - Math.cos(angle) * radius
    const intersectY = centerY - Math.sin(angle) * radius
    
    return { x: intersectX, y: intersectY, angle }
  }

  return (
    <div className="relative w-full max-w-4xl mx-auto min-h-[400px] md:min-h-[600px] flex items-center justify-center py-8 rounded-xl sm:rounded-2xl overflow-hidden">
      {/* Background gradient matching hero section */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E] rounded-xl sm:rounded-2xl" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(216,158,40,0.12),_transparent_60%)] rounded-xl sm:rounded-2xl" aria-hidden="true" />
      {/* SVG Container for arrows - Mobile */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none md:hidden"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid meet"
      >
        {sourcingServices.map((service, index) => {
          const boxPos = getBoxPosition(service.position, true) // Mobile
          const circleRadius = 48 // Mobile: w-24 (96px) / 2
          const circleIntersection = getCircleIntersection(boxPos.x, boxPos.y, circleRadius)
          const isActive = index === activeIndex

          return (
            <g key={`mobile-${index}`}>
              {/* Animated dots flying along the path */}
              {[0, 1, 2].map((dotIndex) => (
                <circle
                  key={dotIndex}
                  r="3"
                  fill={isActive ? "#D89E28" : "#666"}
                  className="transition-colors duration-500"
                  opacity="0.9"
                  style={{ filter: isActive ? "drop-shadow(0 0 2px rgba(216, 158, 40, 0.6))" : "none" }}
                >
                  <animateMotion
                    dur="2.5s"
                    repeatCount="indefinite"
                    begin={`${dotIndex * 0.7}s`}
                    path={`M ${boxPos.x} ${boxPos.y} L ${circleIntersection.x} ${circleIntersection.y}`}
                  />
                </circle>
              ))}
            </g>
          )
        })}
      </svg>

      {/* SVG Container for arrows - Desktop */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid meet"
      >
        {sourcingServices.map((service, index) => {
          const boxPos = getBoxPosition(service.position, false) // Desktop
          const circleRadius = 96 // Desktop: w-48 (192px) / 2
          const circleIntersection = getCircleIntersection(boxPos.x, boxPos.y, circleRadius)
          const isActive = index === activeIndex

          return (
            <g key={`desktop-${index}`}>
              {/* Animated dots flying along the path */}
              {[0, 1, 2].map((dotIndex) => (
                <circle
                  key={dotIndex}
                  r="4"
                  fill={isActive ? "#D89E28" : "#666"}
                  className="transition-colors duration-500"
                  opacity="0.9"
                  style={{ filter: isActive ? "drop-shadow(0 0 3px rgba(216, 158, 40, 0.6))" : "none" }}
                >
                  <animateMotion
                    dur="2.5s"
                    repeatCount="indefinite"
                    begin={`${dotIndex * 0.7}s`}
                    path={`M ${boxPos.x} ${boxPos.y} L ${circleIntersection.x} ${circleIntersection.y}`}
                  />
                </circle>
              ))}
            </g>
          )
        })}
      </svg>

      {/* Service Boxes */}
      {sourcingServices.map((service, index) => {
        const styles = getPositionStyles(service.position)
        const isActive = index === activeIndex

        return (
          <div key={index} className="absolute z-20" style={styles}>
            {/* Service Box */}
            <div
              className={`bg-white rounded-lg border-2 transition-all duration-500 flex items-center justify-center p-1.5 md:p-3 ${
                isActive
                  ? "border-[#D89E28] shadow-lg scale-105"
                  : "border-gray-300 shadow-md"
              } w-20 h-[56px] md:w-32 md:h-20`}
            >
              <p
                className={`text-[9px] md:text-xs font-light text-center leading-tight transition-colors ${
                  isActive ? "text-[#D89E28]" : "text-gray-700"
                }`}
              >
                {service.name}
              </p>
            </div>
          </div>
        )
      })}

      {/* Central Golden Circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
        <div
          className="w-20 h-20 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full border-2 md:border-4 border-[#D89E28] bg-white/95 backdrop-blur-sm flex items-center justify-center animate-zoom-in-out"
          style={{
            boxShadow: "0 8px 32px 0 rgba(216, 158, 40, 0.4)",
          }}
        >
          <div className="text-center px-1.5 md:px-2">
            <p className="text-[9px] md:text-xs lg:text-sm font-medium text-[#D89E28] leading-tight">
              Perfect
            </p>
            <p className="text-[9px] md:text-xs lg:text-sm font-medium text-[#D89E28] leading-tight">
              Property
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
