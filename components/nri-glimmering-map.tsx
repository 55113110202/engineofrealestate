"use client"

import { useEffect, useState } from "react"
import DOMPurify from "isomorphic-dompurify"

export function NRIGlimmeringMap() {
  const [svgContent, setSvgContent] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const loadSVG = async () => {
      try {
        // Use dark map for the dark hero section
        const svgFile = "/map-dark.svg"
        const response = await fetch(svgFile)
        const svgText = await response.text()
        const sanitizedSvg = DOMPurify.sanitize(svgText, { USE_PROFILES: { svg: true, svgFilters: true } })
        setSvgContent(sanitizedSvg)
      } catch (error) {
        console.error("Failed to load SVG:", error)
      }
    }

    if (mounted) {
      loadSVG()
    }
  }, [mounted])

  useEffect(() => {
    if (svgContent) {
      const timer = setTimeout(() => {
        const rects = document.querySelectorAll("#nri-map-svg rect")

        const amberColor = "#d6a642" // Using the NRI page amber color

        rects.forEach((rect) => {
          const duration = Math.random() * 15 + 15 // 15-30 seconds
          const delay = Math.random() * 8 // 0-8 seconds

          // Force all rects to amber
          rect.setAttribute("fill", amberColor)
          rect.setAttribute("style", `animation: nri-glimmer ${duration}s ease-in-out ${delay}s infinite alternate;`)
        })

        // Check if style already exists
        if (!document.getElementById("nri-glimmer-style")) {
          const style = document.createElement("style")
          style.id = "nri-glimmer-style"
          style.textContent = `
            @keyframes nri-glimmer {
              0% { opacity: 1; }
              100% { opacity: 0.7; }
            }
            #nri-map-svg svg {
              width: 100%;
              height: 100%;
              display: block;
              margin: 0;
              padding: 0;
            }
          `
          document.head.appendChild(style)
        }
      }, 100)

      return () => clearTimeout(timer)
    }
  }, [svgContent])

  if (!mounted) {
    return (
      <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] flex items-center justify-center">
        <div className="bg-neutral-100 animate-pulse rounded-lg w-full h-full" />
      </div>
    )
  }

  return (
    <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] flex items-center justify-center overflow-hidden relative rounded-xl sm:rounded-2xl bg-white">
      {svgContent ? (
        <div
          id="nri-map-svg"
          className="w-full h-full flex items-center justify-center relative z-10"
          dangerouslySetInnerHTML={{ __html: svgContent }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        />
      ) : (
        <div className="bg-neutral-100 animate-pulse rounded-lg w-full h-full relative z-10" />
      )}
    </div>
  )
}

