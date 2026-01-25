"use client"

import { Navigation } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

type PropertyMapProps = {
  mapEmbedUrl: string
  googleLocationPin?: string
}

export function PropertyMap({ mapEmbedUrl, googleLocationPin }: PropertyMapProps) {
  // Generate Google Maps directions URL
  const getDirectionsUrl = () => {
    // If we have a raw location pin, use it
    if (googleLocationPin) {
      const locationPin = googleLocationPin.trim()

      // If it's coordinates (lat,lng format)
      if (/^-?\d+\.?\d*,\s*-?\d+\.?\d*$/.test(locationPin)) {
        const [lat, lng] = locationPin.split(',').map((c: string) => c.trim())
        return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
      }

      // If it's a Google Maps link, extract the location
      if (locationPin.includes('google.com/maps')) {
        try {
          const url = new URL(locationPin)
          const query = url.searchParams.get('q') || url.searchParams.get('ll')
          if (query) {
            return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
          }
        } catch {
          // Fall through to use as destination
        }
      }

      // Use the location pin as destination
      return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(locationPin)}`
    }

    // Try to extract location from mapEmbedUrl
    if (mapEmbedUrl) {
      try {
        const url = new URL(mapEmbedUrl)
        const query = url.searchParams.get('q')
        if (query) {
          return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`
        }

        // Try to extract from pb parameter (embed URLs)
        const pb = url.searchParams.get('pb')
        if (pb) {
          // Extract coordinates from pb parameter
          const coordMatch = pb.match(/!3d(-?\d+\.?\d*)!4d(-?\d+\.?\d*)/)
          if (coordMatch) {
            return `https://www.google.com/maps/dir/?api=1&destination=${coordMatch[1]},${coordMatch[2]}`
          }
        }
      } catch {
        // Fallback to default
      }
    }

    // Fallback: Open Google Maps without specific destination
    return 'https://www.google.com/maps'
  }

  const handleGetDirections = () => {
    const directionsUrl = getDirectionsUrl()
    window.open(directionsUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <Card className="border border-white/10 shadow-lg bg-white/95 backdrop-blur">
      <CardHeader className="pb-0 !pb-0 gap-0">
        <div className="flex items-center justify-center gap-2 mb-0">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D89E28]/40 to-transparent" />
          <span className="text-xs font-light uppercase tracking-widest text-[#D89E28]">Approx location</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D89E28]/40 to-transparent" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-0 -mt-3">
        <div className="aspect-square w-full overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            loading="lazy"
            allowFullScreen
            style={{ border: 0 }}
            title="Property location map"
          />
        </div>
        <Button
          variant="outline"
          className="w-full border-[#D89E28] text-[#D89E28] hover:bg-[#D89E28] hover:text-white"
          onClick={handleGetDirections}
        >
          <Navigation className="h-4 w-4 mr-2" />
          Get directions
        </Button>
      </CardContent>
    </Card>
  )
}

