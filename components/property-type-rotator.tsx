"use client"

import { useState, useEffect } from "react"

const propertyTypes = [
  {
    name: "Residential",
    image: "/residential.svg",
    borderColor: "border-amber-300"
  },
  {
    name: "Commercial",
    image: "/commercial.svg",
    borderColor: "border-blue-300"
  },
  {
    name: "Agricultural",
    image: "/agricultural.svg",
    borderColor: "border-emerald-300"
  },
  {
    name: "Industrial",
    image: "/industrial.svg",
    borderColor: "border-rose-300"
  }
]

export function PropertyTypeRotator() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % propertyTypes.length)
    }, 2000) // Change every 2 seconds

    return () => clearInterval(interval)
  }, [])

  const currentProperty = propertyTypes[currentIndex]

  return (
    <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full bg-white/95 backdrop-blur-sm flex items-center justify-center z-10 transition-all duration-500 overflow-hidden"
      style={{ boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)' }}>
      <div className="flex items-center justify-center w-full h-full p-4">
        <img
          src={currentProperty.image}
          alt={`${currentProperty.name} properties`}
          className="w-[88px] h-[88px] md:w-[112px] md:h-[112px] lg:w-[128px] lg:h-[128px] object-contain"
        />
      </div>
    </div>
  )
}

