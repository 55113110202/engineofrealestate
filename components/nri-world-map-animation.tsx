"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

// Component to animate connections
function AnimatedConnections({ activeIndex, locations, targetLocation }: { activeIndex: number, locations: any[], targetLocation: any }) {
  const map = useMap()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) return 0
        return prev + 0.02
      })
    }, 40)

    return () => clearInterval(interval)
  }, [activeIndex])

  useEffect(() => {
    const polylines: L.Polyline[] = []
    const dots: L.CircleMarker[] = []

    locations.forEach((loc, index) => {
      const from = L.latLng(loc.coordinates[0], loc.coordinates[1])
      const to = L.latLng(targetLocation.coordinates[0], targetLocation.coordinates[1])
      const isActive = index === activeIndex

      // Draw connection line
      const polyline = L.polyline([from, to], {
        color: "#D89E28",
        weight: isActive ? 2 : 1,
        opacity: isActive ? 0.8 : 0.3,
        dashArray: isActive ? "5, 3" : "3, 5",
      }).addTo(map)
      polylines.push(polyline)

      // Add animated dot for active connection
      if (isActive) {
        const currentLat = from.lat + (to.lat - from.lat) * progress
        const currentLng = from.lng + (to.lng - from.lng) * progress
        const currentPoint = L.latLng(currentLat, currentLng)

        const dot = L.circleMarker(currentPoint, {
          radius: 4,
          fillColor: "#D89E28",
          fillOpacity: 1,
          color: "none",
        }).addTo(map)
        dots.push(dot)
      }
    })

    return () => {
      polylines.forEach((p) => map.removeLayer(p))
      dots.forEach((d) => map.removeLayer(d))
    }
  }, [activeIndex, progress, map, locations, targetLocation])

  return null
}

export function NRIWorldMapAnimation() {
  const [activeConnection, setActiveConnection] = useState(0)

  const nriLocations = [
    { name: "USA", coordinates: [39, -95], label: "USA" },
    { name: "UK", coordinates: [54, -2], label: "UK" },
    { name: "UAE", coordinates: [24, 54], label: "UAE" },
    { name: "Australia", coordinates: [-25, 133], label: "Australia" },
    { name: "Canada", coordinates: [56, -106], label: "Canada" },
    { name: "Singapore", coordinates: [1, 103], label: "Singapore" },
  ]

  const indiaLocation = { coordinates: [12.9, 77.6], label: "Bengaluru, India" }

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveConnection((prev) => (prev + 1) % nriLocations.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  // Custom marker icons
  const createCustomIcon = (isActive: boolean, isIndia: boolean = false) => {
    const size = isIndia ? 14 : isActive ? 12 : 8
    const color = isIndia ? "#D89E28" : isActive ? "#D89E28" : "#4A90E2"
    
    return L.divIcon({
      className: "custom-marker",
      html: `<div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border-radius: 50%;
        border: 2px solid white;
        box-shadow: 0 0 8px rgba(216, 158, 40, 0.8);
      "></div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    })
  }

  useEffect(() => {
    // Remove attribution after map loads
    const removeAttribution = () => {
      const attribution = document.querySelector('.leaflet-control-attribution')
      if (attribution) {
        ;(attribution as HTMLElement).style.display = 'none'
        ;(attribution as HTMLElement).remove()
      }
    }

    removeAttribution()
    const interval = setInterval(removeAttribution, 100)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full max-w-5xl mx-auto px-2 sm:px-4">
      <div className="nri-leaflet-map h-[300px] sm:h-[400px] md:h-[450px] w-full rounded-lg overflow-hidden">
        <MapContainer
          center={[20, 20]}
          zoom={2}
          className="h-full w-full"
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          touchZoom={false}
          doubleClickZoom={false}
          boxZoom={false}
          keyboard={false}
          attributionControl={false}
        >
          {/* Borderless tile layer - Using CartoDB Positron (minimal borders) */}
          <TileLayer
            attribution=""
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            subdomains="abcd"
            maxZoom={19}
          />

          {/* Animated connections */}
          <AnimatedConnections
            activeIndex={activeConnection}
            locations={nriLocations}
            targetLocation={indiaLocation}
          />

          {/* NRI Location markers */}
          {nriLocations.map((location, index) => {
            const isActive = activeConnection === index
            return (
              <Marker
                key={location.name}
                position={[location.coordinates[0], location.coordinates[1]]}
                icon={createCustomIcon(isActive)}
              >
                <Popup>
                  <div className="text-sm font-medium text-[#D89E28]">{location.label}</div>
                </Popup>
              </Marker>
            )
          })}

          {/* India marker */}
          <Marker
            position={[indiaLocation.coordinates[0], indiaLocation.coordinates[1]]}
            icon={createCustomIcon(true, true)}
          >
            <Popup>
              <div className="text-sm font-medium text-[#D89E28]">{indiaLocation.label}</div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  )
}
