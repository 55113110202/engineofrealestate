'use client'

import { useEffect, useRef, useState } from 'react'

interface Step {
  title: string
  color: string
  step: string
}

interface NRIProcessFlowProps {
  steps?: Step[]
}

const defaultSteps: Step[] = [
  { title: "Log Your Service Request", color: "bg-neutral-600", step: "01" },
  { title: "Physical & Document Verification", color: "bg-blue-500/20 border border-blue-500/30", step: "02" },
  { title: "Market Assessment & Strategy", color: "bg-blue-500/20 border border-blue-500/30", step: "03" },
  { title: "Build & Execute Customized Service Plan", color: "bg-blue-500/20 border border-blue-500/30", step: "04" },
  { title: "Reach Your Goal", color: "bg-[#d6a642]/20 border border-[#d6a642]/30", step: "05" },
]

export function NRIProcessFlow({ steps = defaultSteps }: NRIProcessFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const currentSteps = steps

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return

      const rect = containerRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Start animation when container enters viewport
      const containerTop = rect.top
      const containerHeight = rect.height
      const viewportCenter = windowHeight * 0.5
      
      // Calculate which steps should be visible based on scroll position
      const visible: number[] = []
      
      if (containerTop < viewportCenter && containerTop + containerHeight > 0) {
        // Calculate progress through the container
        const progress = Math.max(0, Math.min(1, (viewportCenter - containerTop) / (containerHeight * 0.8)))
        
        // Show steps progressively
        currentSteps.forEach((_, index) => {
          const stepProgress = (index + 1) / currentSteps.length
          if (progress >= stepProgress * 0.8) {
            visible.push(index)
          }
        })
      }
      
      setVisibleSteps(visible)
    }

    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    handleScroll() // Initial check

    return () => window.removeEventListener('scroll', onScroll)
  }, [currentSteps])

  return (
    <div ref={containerRef} className="relative flex flex-col items-center gap-4">
      {currentSteps.map((step, idx) => {
        const isVisible = visibleSteps.includes(idx)
        const isActive = visibleSteps.length > 0 && idx === visibleSteps.length - 1
        
        return (
          <div key={idx} className="relative w-full flex flex-col items-center">
            {/* Connecting Line */}
            {idx < currentSteps.length - 1 && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-8 sm:h-10 bg-gradient-to-b from-white/30 to-white/10 overflow-hidden">
                <div 
                  className={`absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#d6a642] rounded-full transition-all duration-500 ${
                    isVisible ? 'opacity-100 scale-100 animate-pulse' : 'opacity-0 scale-0'
                  }`}
                  style={{
                    transitionDelay: `${idx * 200}ms`
                  }}
                ></div>
                <div 
                  className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#d6a642]/40 to-transparent transition-all duration-700 ${
                    isVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    transitionDelay: `${idx * 200}ms`,
                    transform: isVisible ? 'translateY(0)' : 'translateY(-100%)'
                  }}
                ></div>
              </div>
            )}
            {/* Step Box */}
            <div 
              className={`${step.color} px-4 sm:px-6 py-3 sm:py-4 rounded-lg text-white text-center w-full max-w-[280px] sm:max-w-[320px] relative z-10 transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-4 scale-95'
              } ${
                isActive ? 'ring-2 ring-[#d6a642]/50 shadow-lg shadow-[#d6a642]/20' : ''
              } hover:scale-105 hover:shadow-lg hover:shadow-[#d6a642]/20`}
              style={{
                transitionDelay: `${idx * 200}ms`
              }}
            >
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/60 mb-1">{step.step}</div>
              <div className="text-xs sm:text-sm font-light leading-tight">{step.title}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

