"use client"

import dynamic from "next/dynamic"

// Dynamically import map component to avoid SSR issues with Leaflet
const NRIWorldMapAnimation = dynamic(() => import("@/components/nri-world-map-animation").then((mod) => mod.NRIWorldMapAnimation), {
  ssr: false,
  loading: () => <div className="w-full h-[400px] bg-gray-100 rounded-lg animate-pulse" />
})

export function NRIMapWrapper() {
  return <NRIWorldMapAnimation />
}


