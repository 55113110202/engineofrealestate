'use client'

import { useEffect, useRef, useState } from 'react'

export function AnimatedVerticalLine() {
  const lineRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!lineRef.current) return

      // Find the parent container
      const container = lineRef.current.parentElement
      if (!container) return

      const rect = container.getBoundingClientRect()
      const windowHeight = window.innerHeight
      
      // Calculate when the container enters the viewport
      const containerTop = rect.top
      const containerHeight = rect.height
      
      // Start animation when container is 80% down the viewport
      const startPoint = windowHeight * 0.8
      // End animation when container bottom passes viewport top
      const endPoint = -containerHeight * 0.2
      
      // Calculate progress (0 to 1)
      let progress = 0
      if (containerTop < startPoint && containerTop > endPoint) {
        progress = 1 - (containerTop - endPoint) / (startPoint - endPoint)
      } else if (containerTop <= endPoint) {
        progress = 1
      }
      
      // Clamp progress between 0 and 1
      progress = Math.max(0, Math.min(1, progress))
      
      setScale(progress)
    }

    // Use requestAnimationFrame for smoother performance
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
  }, [])

  return (
    <div 
      ref={lineRef}
      className="absolute left-0 top-0 bottom-0 w-1 bg-[#d6a642]"
      style={{ 
        width: '4px',
        transform: `scaleY(${scale})`,
        transformOrigin: 'top',
        transition: 'transform 0.15s ease-out'
      }}
    />
  )
}

