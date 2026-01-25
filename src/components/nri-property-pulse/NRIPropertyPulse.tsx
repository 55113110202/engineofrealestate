"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"
import * as topojson from "topojson-client"

interface NRIPropertyPulseProps {
  onIndiaClick?: () => void
}

// Region mapping for animation
const REGIONS = [
  {
    id: "north-america",
    name: "North America",
    // USA (840), Canada (124), Mexico (484)
    ids: [840, 124, 484], 
    color: "#fef3c7", // Light yellow
    borderColor: "#fbbf24" // Amber border
  },
  {
    id: "europe",
    name: "Europe",
    // UK (826), Germany (276), France (250), etc.
    ids: [826, 276, 250, 380, 724, 528, 756, 752, 578, 208, 372, 246, 620, 40, 56, 348, 616],
    color: "#dbeafe", // Light blue
    borderColor: "#60a5fa" // Blue border
  },
  {
    id: "middle-east",
    name: "Middle East",
    // UAE (784), Saudi (682), Qatar (634), Oman (512), Kuwait (414), Bahrain (48)
    ids: [784, 682, 634, 512, 414, 48, 376, 368, 364, 400, 422, 268],
    color: "#fce7f3", // Light pink
    borderColor: "#f472b6" // Pink border
  },
  {
    id: "south-america",
    name: "South America",
    // Brazil (76), Argentina (32), Chile (152), etc.
    ids: [76, 32, 152, 170, 862, 218, 600, 188, 858, 591, 604, 214],
    color: "#dcfce7", // Light green
    borderColor: "#4ade80" // Green border
  },
  {
    id: "southeast-asia",
    name: "Southeast Asia",
    // Singapore (702), Malaysia (458), Thailand (764), Indonesia (360), Philippines (608), Vietnam (704)
    ids: [702, 458, 764, 360, 608, 704, 104, 116, 626, 418, 496, 586],
    color: "#fef3c7", // Light yellow
    borderColor: "#fbbf24" // Amber border
  },
  {
    id: "east-asia",
    name: "East Asia",
    // Japan (392), South Korea (410), China (156), Hong Kong (344), Taiwan (158)
    ids: [392, 410, 156, 344, 158],
    color: "#e0e7ff", // Light indigo
    borderColor: "#818cf8" // Indigo border
  },
  {
    id: "oceania",
    name: "Oceania",
    // Australia (36), New Zealand (554), Fiji (242)
    ids: [36, 554, 242, 598, 540, 570],
    color: "#f0fdf4", // Light emerald
    borderColor: "#34d399" // Emerald border
  },
  {
    id: "africa",
    name: "Africa",
    // All African countries - ISO 3166-1 numeric codes
    ids: [
      12,    // Algeria
      24,    // Angola
      72,    // Botswana
      854,   // Burkina Faso
      108,   // Burundi
      120,   // Cameroon
      132,   // Cape Verde
      140,   // Central African Republic
      148,   // Chad
      174,   // Comoros
      178,   // Congo
      180,   // Democratic Republic of the Congo
      204,   // Benin
      226,   // Equatorial Guinea
      231,   // Ethiopia
      232,   // Eritrea
      262,   // Djibouti
      266,   // Gabon
      270,   // Gambia
      288,   // Ghana
      324,   // Guinea
      384,   // Côte d'Ivoire
      404,   // Kenya
      426,   // Lesotho
      430,   // Liberia
      434,   // Libya
      450,   // Madagascar
      454,   // Malawi
      466,   // Mali
      478,   // Mauritania
      480,   // Mauritius
      504,   // Morocco
      508,   // Mozambique
      516,   // Namibia
      562,   // Niger
      566,   // Nigeria
      624,   // Guinea-Bissau
      638,   // Réunion
      646,   // Rwanda
      654,   // Saint Helena
      678,   // São Tomé and Príncipe
      686,   // Senegal
      690,   // Seychelles
      694,   // Sierra Leone
      706,   // Somalia
      710,   // South Africa
      716,   // Zimbabwe
      728,   // South Sudan
      729,   // Sudan
      732,   // Western Sahara
      736,   // Sudan (old)
      740,   // Suriname (not in Africa, but keeping for completeness)
      748,   // Eswatini
      768,   // Togo
      788,   // Tunisia
      800,   // Uganda
      818,   // Egypt
      834,   // Tanzania
      894    // Zambia
    ],
    color: "#fff7ed", // Light orange
    borderColor: "#fb923c" // Orange border
  }
]

export function NRIPropertyPulse({ onIndiaClick }: NRIPropertyPulseProps = {}) {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 900, height: 400 })
  const [worldData, setWorldData] = useState<any>(null)
  const [markerPos, setMarkerPos] = useState<{ x: number; y: number } | null>(null)
  const [mounted, setMounted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle Resize and Initial Dimensions
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth || 600
        const height = containerRef.current.clientHeight || 400
        setDimensions({ width, height })
      }
    }
    
    if (mounted && containerRef.current) {
      handleResize()
    }
    
    window.addEventListener('resize', handleResize)
    const timeout = setTimeout(handleResize, 100)

    return () => {
      window.removeEventListener('resize', handleResize)
      clearTimeout(timeout)
    }
  }, [mounted])

  // Fetch Topology
  useEffect(() => {
    if (!mounted) return

    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((data) => {
        setWorldData(data)
        setError(null)
      })
      .catch(err => {
        console.error("Failed to load topology", err)
        setError("Failed to load map data")
      })
  }, [mounted])

  // Main D3 Render & Animation Loop
  useEffect(() => {
    if (!svgRef.current || !worldData || !mounted) return
    
    const width = dimensions.width || 900
    const height = dimensions.height || 400
    
    if (width === 0 || height === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()
    
    svg.attr("width", width).attr("height", height)

    // Projection setup
    const projection = d3.geoNaturalEarth1()
      .scale(width / 5.5)
      .translate([width / 2, height / 1.8])

    const path = d3.geoPath().projection(projection)

    const g = svg.append("g")

    // Prepare Data
    const land = topojson.feature(worldData, worldData.objects.land)
    const countries = topojson.feature(worldData, worldData.objects.countries) as any
    
    // 1. Draw Background Land (Base Layer)
    g.append("path")
      .datum(land)
      .attr("d", path)
      .attr("fill", "#f1f5f9") // Neutral base
      .style("fill", "#f1f5f9")
      .style("stroke", "none")

    // 2. Draw Countries Group (for animation)
    const countryPaths = g.selectAll("path.country")
      .data(countries.features || [])
      .enter()
      .append("path")
      .attr("class", "country")
      .attr("d", (d: any) => path(d) || "")
      .attr("id", (d: any) => `country-${d.id}`)
      .style("fill", "#f1f5f9") // Start neutral
      .style("stroke", "#cbd5e1") // Subtle borders
      .style("stroke-width", "0.5px")
      .style("stroke-opacity", "0.5")
      .style("transition", "fill 0.33s ease, stroke 0.33s ease") // CSS transition for smoothness (50% faster)
      .attr("cursor", "pointer")

    // Hover Effects (User Interaction)
    countryPaths
      .on("mouseover", function(event, d) {
        d3.select(this)
          .style("fill", "#fde68a") // Light gold hover
          .style("stroke", "#d97706")
          .style("stroke-width", "1px")
          .style("stroke-opacity", "1")
      })
      .on("mouseout", function(event, d) {
        // We revert to neutral, but the animation loop will override this quickly
        // Ideally we check if it's currently active, but for simplicity revert to base
        // The animation loop will 're-gold' it if it's active
        d3.select(this)
          .style("fill", "#f1f5f9")
          .style("stroke", "#cbd5e1")
          .style("stroke-width", "0.5px")
          .style("stroke-opacity", "0.5")
      })

    // 3. India Highlight (Fixed)
    const INDIA_ID = 356
    const indiaPath = g.select(`#country-${INDIA_ID}`)
    if (!indiaPath.empty()) {
      indiaPath
        .style("fill", "#d6a642") // Always Gold
        .style("fill-opacity", "0.3")
        .style("stroke", "#d6a642")
    }

    // 4. Animation Loop
    let activeRegionIndex = 0
    
    // Create a group for temporary animation elements (ripples, lines)
    const animLayer = svg.append("g").attr("class", "anim-layer")

    const animateRegions = () => {
      const region = REGIONS[activeRegionIndex]
      
      // Reset all countries to base state (except India)
      g.selectAll("path.country")
        .filter((d: any) => d.id !== INDIA_ID)
        .transition()
        .duration(333)
        .style("fill", "#f1f5f9")
        .style("stroke", "#cbd5e1")
        .style("stroke-width", "0.5px")

      // Highlight Active Region Countries with varied colors
      g.selectAll("path.country")
        .filter((d: any) => region.ids.includes(Number(d.id))) // Handle both string/number IDs
        .transition()
        .duration(333)
        .style("fill", region.color) // Use region-specific light color
        .style("stroke", region.borderColor) // Use region-specific border color
        .style("stroke-width", "1px")

      // Clear previous animations
      animLayer.selectAll("*").transition().duration(167).style("opacity", 0).remove()

      // Next region
      activeRegionIndex = (activeRegionIndex + 1) % REGIONS.length
    }

    // Start Animation Loop
    // Run once immediately
    animateRegions()
    // Then interval - 50% faster (1333ms instead of 2000ms)
    const intervalId = setInterval(animateRegions, 1333) // 1.33 second cycle

    // Clean up
    return () => {
      clearInterval(intervalId)
      svg.selectAll("*").remove()
    }
  }, [dimensions, worldData, mounted, onIndiaClick])

  // India Marker Position update
  useEffect(() => {
    if (!mounted || !dimensions.width) return
    
    const width = dimensions.width
    const height = dimensions.height
    const projection = d3.geoNaturalEarth1()
      .scale(width / 5.5)
      .translate([width / 2, height / 1.8])

    const bengaluruCoords: [number, number] = [77.5946, 12.9716]
    const projected = projection(bengaluruCoords)
    
    if (projected) {
      setMarkerPos({ x: projected[0], y: projected[1] })
    }
  }, [dimensions, mounted])

  if (!mounted) {
    return (
      <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] flex items-center justify-center">
        <div className="bg-neutral-100 animate-pulse rounded-lg w-full h-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] flex items-center justify-center bg-white rounded-xl sm:rounded-2xl">
        <p className="text-neutral-500 text-sm">Unable to load map</p>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] bg-transparent overflow-hidden">
      {!worldData && (
        <div className="absolute inset-0 flex items-center justify-center z-0">
          <div className="bg-neutral-100 animate-pulse rounded-lg w-full h-full" />
        </div>
      )}
      <svg 
        ref={svgRef} 
        className="w-full h-full block relative z-10"
        style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.05))' }}
      />

      {/* React Pin Overlay - India Marker */}
      {markerPos && (
        <div 
          className="absolute z-20 drop-shadow-2xl group cursor-pointer"
          style={{ 
            left: markerPos.x, 
            top: markerPos.y,
            transform: 'translate(-50%, -100%)', 
            marginTop: '-8px' 
          }}
          onClick={onIndiaClick}
        >
          <div className="relative transition-transform duration-300 hover:scale-105 hover:-translate-y-2">
             {/* Animated Rings behind the pin */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-[#d6a642]/20 rounded-full animate-ping" />
            <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#d6a642]/40 rounded-full animate-pulse" />
            
            <svg 
              width="60" 
              height="74" 
              viewBox="0 0 140 170" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              <path 
                d="M70 170C70 170 140 110 140 70C140 31.3401 108.66 0 70 0C31.3401 0 0 31.3401 0 70C0 110 70 170 70 170Z" 
                fill="#d97706" 
              />
            </svg>

            <div className="absolute top-0 left-0 w-full h-[50px] flex flex-col items-center justify-center text-center pt-1">
              <span className="text-white text-[8px] font-bold tracking-widest uppercase opacity-90 leading-tight">NRI</span>
              <span className="text-white text-[9px] font-extrabold tracking-wider uppercase leading-none my-0.5">Properties</span>
              <span className="text-white text-[8px] font-semibold tracking-wide uppercase leading-tight opacity-90">In India</span>
            </div>
            
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-amber-400 rounded-full opacity-90 blur-[1px]"></div>
          </div>
        </div>
      )}
    </div>
  )
}


