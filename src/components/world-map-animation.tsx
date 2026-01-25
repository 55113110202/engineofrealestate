'use client'

import { useEffect, useRef } from 'react'
import Globe from 'globe.gl'

export function WorldMapAnimation() {
  const globeEl = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!globeEl.current) return

    const globe = new Globe(globeEl.current)
      .globeImageUrl('//unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor('#d6a642')
      .atmosphereAltitude(0.1)
      .pointOfView({ lat: 12.9716, lng: 77.5946, altitude: 2.0 }) // Bangalore coordinates - increased altitude to fit better
      .enablePointerInteraction(false)
      .width(globeEl.current.clientWidth || 400)
      .height(globeEl.current.clientHeight || 350)

    // Static view - no rotation

    // Add Bangalore marker
    globe.pointsData([
      { lat: 12.9716, lng: 77.5946, size: 0.5, color: '#d6a642' } // Bangalore
    ])
    globe.pointColor('color')
    globe.pointRadius('size')
    globe.pointAltitude(0.01)

    // Handle resize
    const handleResize = () => {
      if (globeEl.current) {
        const newWidth = globeEl.current.clientWidth
        const newHeight = globeEl.current.clientHeight
        globe.width(newWidth).height(newHeight)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      globe._destructor()
    }
  }, [])

  return (
    <div 
      ref={globeEl} 
      className="w-full h-full min-h-[300px] sm:min-h-[350px] overflow-hidden"
      style={{ background: 'transparent', position: 'relative', margin: 0, padding: 0 }}
    />
  )
}

