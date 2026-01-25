"use client"

import { useState, useEffect, useRef } from "react"
import { MapPin, X, Building2, Map } from "lucide-react"

type Location = {
  name: string
  type: "city" | "area"
  count: number
  city?: string
}

type LocationAutocompleteProps = {
  value: { city: string; area: string }
  onChange: (value: { city: string; area: string }) => void
}

export function LocationAutocomplete({ value, onChange }: LocationAutocompleteProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [locations, setLocations] = useState<Location[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Fetch locations on mount
  useEffect(() => {
    const fetchLocations = async () => {
      setLoading(true)
      try {
        const response = await fetch("/api/get-locations")
        const data = await response.json()
        if (data.success) {
          setLocations(data.locations.all || [])
        }
      } catch (error) {
        console.error("Failed to fetch locations:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchLocations()
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Filter locations based on query
  const filteredLocations = query
    ? locations.filter((loc) =>
        loc.name.toLowerCase().includes(query.toLowerCase())
      )
    : locations

  // Group by type
  const cities = filteredLocations.filter((loc) => loc.type === "city")
  const areas = filteredLocations.filter((loc) => loc.type === "area")

  const handleSelect = (location: Location) => {
    if (location.type === "city") {
      onChange({ city: location.name, area: "" })
    } else {
      onChange({ city: location.city || "", area: location.name })
    }
    setQuery("")
    setIsOpen(false)
  }

  const handleClear = () => {
    onChange({ city: "", area: "" })
    setQuery("")
  }

  const displayValue = value.area 
    ? `${value.area}${value.city ? `, ${value.city}` : ""}`
    : value.city || ""

  return (
    <div ref={containerRef} className="relative">
      <h3 className="text-xs font-light text-[#2d2d2d] mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>
        Location
      </h3>
      
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search city or area..."
          value={isOpen ? query : displayValue}
          onChange={(e) => {
            setQuery(e.target.value)
            if (!isOpen) setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-10 pr-10 py-3 border-2 border-[#E5E5E5] text-sm bg-white font-light text-[#2d2d2d] placeholder:text-[#999999] focus:outline-none focus:border-[#D89E28] transition-colors"
        />
        {(displayValue || query) && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999999] hover:text-[#2d2d2d] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Selected location badge */}
      {displayValue && !isOpen && (
        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 bg-[#D89E28]/10 border border-[#D89E28]/30 text-sm text-[#2d2d2d]">
          <MapPin className="w-3 h-3 text-[#D89E28]" />
          <span className="font-light">{displayValue}</span>
          <button onClick={handleClear} className="text-[#D89E28] hover:text-[#b58530]">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border-2 border-[#E5E5E5] shadow-lg max-h-64 overflow-y-auto">
          {loading ? (
            <div className="px-4 py-3 text-sm text-[#999999] font-light">Loading locations...</div>
          ) : filteredLocations.length === 0 ? (
            <div className="px-4 py-3 text-sm text-[#999999] font-light">No locations found</div>
          ) : (
            <>
              {/* Cities */}
              {cities.length > 0 && (
                <div>
                  <div className="px-3 py-2 text-xs font-medium text-[#999999] uppercase tracking-wide bg-[#F7F7F7] border-b border-[#E5E5E5]">
                    Cities
                  </div>
                  {cities.slice(0, 5).map((location) => (
                    <button
                      key={`city-${location.name}`}
                      onClick={() => handleSelect(location)}
                      className="w-full px-4 py-2.5 text-left hover:bg-[#F7F7F7] transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#D89E28]" />
                        <span className="text-sm font-light text-[#2d2d2d]">{location.name}</span>
                      </div>
                      <span className="text-xs text-[#999999] group-hover:text-[#D89E28]">
                        {location.count} {location.count === 1 ? "property" : "properties"}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Areas */}
              {areas.length > 0 && (
                <div>
                  <div className="px-3 py-2 text-xs font-medium text-[#999999] uppercase tracking-wide bg-[#F7F7F7] border-b border-[#E5E5E5]">
                    Areas
                  </div>
                  {areas.slice(0, 10).map((location) => (
                    <button
                      key={`area-${location.name}`}
                      onClick={() => handleSelect(location)}
                      className="w-full px-4 py-2.5 text-left hover:bg-[#F7F7F7] transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2">
                        <Map className="w-4 h-4 text-[#D89E28]" />
                        <div>
                          <span className="text-sm font-light text-[#2d2d2d]">{location.name}</span>
                          {location.city && (
                            <span className="text-xs text-[#999999] ml-1">in {location.city}</span>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-[#999999] group-hover:text-[#D89E28]">
                        {location.count}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
