'use client'

import { useEffect, useRef, useState } from 'react'

interface Step {
  title: string
  color: string
  step: string
}

interface EnrollmentProcessFlowProps {
  steps?: Step[]
}

const defaultSteps: Step[] = [
  { title: "Log your Property", color: "bg-gradient-to-br from-blue-600 to-blue-700 border border-blue-500", step: "01" },
  { title: "Physical & Document Verification", color: "bg-gradient-to-br from-cyan-600 to-cyan-700 border border-cyan-500", step: "02" },
  { title: "Market Assessment", color: "bg-gradient-to-br from-teal-600 to-teal-700 border border-teal-500", step: "03" },
  { title: "Build & Execute Customized Marketing Strategy", color: "bg-gradient-to-br from-amber-600 to-amber-700 border border-amber-500", step: "04" },
  { title: "Reach Your Goal", color: "bg-gradient-to-br from-[#d6a642] to-[#b8941f] border border-[#d6a642]", step: "05" },
]

export function EnrollmentProcessFlow({ steps = defaultSteps }: EnrollmentProcessFlowProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const [hasAnimated, setHasAnimated] = useState(false)
  const currentSteps = steps

  useEffect(() => {
    // If animation has completed, don't run it again
    if (hasAnimated && visibleSteps.length === currentSteps.length) {
      return
    }

    const handleScroll = () => {
      if (!containerRef.current) return
      if (hasAnimated && visibleSteps.length === currentSteps.length) return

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
        
        // If all steps are visible, mark animation as complete
        if (visible.length === currentSteps.length && !hasAnimated) {
          setHasAnimated(true)
        }
      }
      
      // Only update if we have new visible steps (progressive reveal)
      if (visible.length > visibleSteps.length) {
        setVisibleSteps(visible)
      }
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
  }, [currentSteps, hasAnimated, visibleSteps.length])

  return (
    <div ref={containerRef} className="relative flex flex-col items-center gap-4">
      {currentSteps.map((step, idx) => {
        const isVisible = visibleSteps.includes(idx)
        const isActive = !hasAnimated && visibleSteps.length > 0 && idx === visibleSteps.length - 1
        
        return (
          <div key={idx} className="relative w-full flex flex-col items-center">
            {/* Connecting Line */}
            {idx < currentSteps.length - 1 && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0.5 h-8 sm:h-10 bg-gradient-to-b from-white/50 to-white/20 overflow-hidden">
                <div 
                  className={`absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#d6a642] rounded-full transition-all duration-500 shadow-lg shadow-[#d6a642]/50 ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                  }`}
                  style={{
                    transitionDelay: `${idx * 200}ms`
                  }}
                ></div>
                <div 
                  className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#d6a642]/70 to-transparent transition-all duration-700 ${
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
                isActive ? 'ring-2 ring-[#d6a642]/80 shadow-lg shadow-[#d6a642]/40' : ''
              } hover:scale-105 hover:shadow-lg hover:shadow-[#d6a642]/40`}
              style={{
                transitionDelay: `${idx * 200}ms`
              }}
            >
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/90 mb-1 font-light">{step.step}</div>
              <div className="text-xs sm:text-sm font-light leading-tight text-white">{step.title}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

