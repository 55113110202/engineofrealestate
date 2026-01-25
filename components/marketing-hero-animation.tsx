"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  targetX: number
  targetY: number
  progress: number
  delay: number
}

export function MarketingHeroAnimation() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [isMobile, setIsMobile] = useState(false)
  
  const centerX = 50 // percentage
  const centerY = 50 // percentage - centered

  const channels = [
    {
      angle: 300,
      label: "Social Media",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
      color: "#e4405f"
    },
    {
      angle: 0,
      label: "Messaging",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      ),
      color: "#25D366"
    },
    {
      angle: 60,
      label: "Networking",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
      ),
      color: "#14b8a6"
    },
    {
      angle: 120,
      label: "DIGITAL MARKETING",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
          <path d="M12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z"/>
        </svg>
      ),
      color: "#10b981"
    },
    {
      angle: 180,
      label: "advertisement",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
        </svg>
      ),
      color: "#8b5cf6"
    },
    {
      angle: 240,
      label: "email/sms",
      icon: (
        <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
      ),
      color: "#d97706"
    }
  ]

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = []
      const particleCount = isMobile ? 2 : 6 // Fewer particles on mobile
      channels.forEach((channel, channelIndex) => {
        for (let i = 0; i < particleCount; i++) {
          const angle = (channel.angle * Math.PI) / 180
          const distance = isMobile ? 33 : 35 // Increased mobile distance
          const targetX = centerX + Math.cos(angle) * distance
          const targetY = centerY + Math.sin(angle) * distance

          newParticles.push({
            id: channelIndex * particleCount + i,
            x: centerX,
            y: centerY,
            targetX,
            targetY,
            progress: 0,
            delay: (channelIndex * particleCount + i) * 0.2,
          })
        }
      })
      setParticles(newParticles)
    }

    generateParticles()
  }, [isMobile])

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles((prev) =>
        prev.map((p) => ({
          ...p,
          progress: p.progress >= 1 ? 0 : p.progress + 0.02,
        }))
      )
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full aspect-square flex items-center justify-center relative overflow-hidden rounded-xl sm:rounded-2xl">
      {/* White background */}
      <div className="absolute inset-0 bg-white rounded-xl sm:rounded-2xl" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(216,158,40,0.05),_transparent_60%)] rounded-xl sm:rounded-2xl" aria-hidden="true" />


      {/* Property at center */}
      <motion.div
        className="absolute z-20 flex items-center justify-center"
        style={{
          left: `${centerX}%`,
          top: `${centerY}%`,
        }}
        initial={{ x: "-50%", y: "-50%", scale: 0 }}
        animate={{ x: "-50%", y: "-50%", scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <div className="relative">
          {/* Center Text "Focused-property Marketing" */}
          <div className="w-[109px] h-[109px] sm:w-[122px] sm:h-[122px] md:w-[136px] md:h-[136px] lg:w-[150px] lg:h-[150px] bg-gradient-to-br from-[#d6a642] to-[#b8941f] rounded-full flex items-center justify-center shadow-lg shadow-[#d6a642]/50">
            <span className="text-white font-light text-[9px] sm:text-[10px] md:text-xs tracking-wide uppercase text-center px-2 leading-tight">
              Focused Property Marketing
            </span>
          </div>

        </div>
      </motion.div>

      {/* Marketing channels positioned around */}
      {channels.map((channel, index) => {
        const angle = (channel.angle * Math.PI) / 180
        const distance = isMobile ? 33 : 35
        const x = centerX + Math.cos(angle) * distance
        const y = centerY + Math.sin(angle) * distance

        return (
          <motion.div
            key={index}
            className="absolute z-10"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
            initial={{ x: "-50%", y: "-50%", opacity: 0, scale: 0 }}
            animate={{ x: "-50%", y: "-50%", opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
          >
            <div className="flex flex-col items-center gap-0.5 sm:gap-1">
              <motion.div
                className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center p-2.5 sm:p-2.5 md:p-3 shadow-sm"
                style={{ color: channel.color }}
                animate={{
                  y: [0, -6, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                  ease: "easeInOut",
                }}
              >
                {channel.icon}
              </motion.div>
              <div className="text-[10px] sm:text-[10px] md:text-[11px] text-gray-600 uppercase tracking-wider whitespace-nowrap">
                {channel.label}
              </div>
            </div>
          </motion.div>
        )
      })}

      {/* Animated particles flowing from center to channels */}
      <div className="absolute inset-0">
        {particles.map((particle) => {
          const particleCount = isMobile ? 2 : 6
          const channelIndex = Math.floor(particle.id / particleCount) % channels.length
          const channel = channels[channelIndex]
          const angle = (channel.angle * Math.PI) / 180
          const distance = isMobile ? 33 : 35
          const targetX = centerX + Math.cos(angle) * distance
          const targetY = centerY + Math.sin(angle) * distance

          return (
            <motion.div
              key={particle.id}
              className="absolute z-5"
              style={{
                left: `${centerX}%`,
                top: `${centerY}%`,
              }}
              animate={{
                left: `${targetX}%`,
                top: `${targetY}%`,
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1, 1, 0.5],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: particle.delay,
                ease: "easeOut",
              }}
            >
              <div
                className={`${isMobile ? 'w-1 h-1' : 'w-2 h-2'} rounded-full transform -translate-x-1/2 -translate-y-1/2`}
                style={{
                  backgroundColor: channel.color,
                  boxShadow: `0 0 ${isMobile ? '6px' : '12px'} ${channel.color}`,
                }}
              />
            </motion.div>
          )
        })}
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
        {channels.map((channel, index) => {
          const angle = (channel.angle * Math.PI) / 180
          const distance = isMobile ? 33 : 35
          const x = centerX + Math.cos(angle) * distance
          const y = centerY + Math.sin(angle) * distance

          return (
            <motion.line
              key={index}
              x1={`${centerX}%`}
              y1={`${centerY}%`}
              x2={`${x}%`}
              y2={`${y}%`}
              stroke={channel.color}
              strokeWidth={isMobile ? "1" : "2"}
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{
                duration: 1.5,
                delay: 0.8 + index * 0.2,
                repeat: Infinity,
                repeatType: "reverse",
                repeatDelay: 2,
              }}
            />
          )
        })}
      </svg>

    </div>
  )
}
