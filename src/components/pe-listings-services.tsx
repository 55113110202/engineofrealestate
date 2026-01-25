"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"

interface ServiceCardProps {
  id: string
  title: string
  description: string
  link: string
  icon: React.ReactNode
  index: number
}

export function PEListingsServices() {
  const services = [
    {
      id: "01",
      title: "List Property",
      description: "Submit your property listing in less than 90 seconds with our streamlined process.",
      link: "/list-property",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      id: "02",
      title: "Search Property",
      description: "Browse and filter through our extensive premium property collection.",
      link: "/properties",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      id: "03",
      title: "Reach Us",
      description: "Direct line to our expert team for inquiries and dedicated support.",
      link: "/reach-us",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  ]

  return (
    <section className="py-8 px-4 bg-white relative overflow-hidden">
      {/* Ambient Light */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D89E28]/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ id, title, description, link, icon, index }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={link} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative h-full min-h-[320px] rounded-3xl overflow-hidden bg-[#44444E] border border-white/5 transition-all duration-500 hover:border-[#D89E28]/50"
      >
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          {/* Gradient Mesh */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#3a3a3a] to-[#2d2d2d]" />
          
          {/* Gold Glow on Hover */}
          <motion.div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(216,158,40,0.15),_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          />

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
          
          {/* Large ID watermark */}
          <div className="absolute -top-10 -right-10 text-[12rem] font-light text-white/[0.02] select-none pointer-events-none">
            {id}
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full p-8 flex flex-col justify-between">
          {/* Top Section: ID & Icon */}
          <div className="flex justify-between items-start">
            <span className="text-5xl font-thin text-white/20 tabular-nums select-none">
              {id}
            </span>
            <motion.div
              className="p-3 rounded-full bg-white/5 border border-white/10 text-[#D89E28]"
              animate={{ 
                rotate: isHovered ? 360 : 0,
                backgroundColor: isHovered ? "rgba(216, 158, 40, 0.2)" : "rgba(255, 255, 255, 0.05)"
              }}
              transition={{ duration: 0.5 }}
            >
              {icon}
            </motion.div>
          </div>

          {/* Bottom Section: Text & CTA */}
          <div className="mt-auto">
            <motion.h3 
              className="text-2xl md:text-3xl font-light text-white mb-3 tracking-wide"
              animate={{ x: isHovered ? 10 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {title}
            </motion.h3>
            
            <div className="h-px w-12 bg-[#D89E28] mb-4 transform origin-left transition-transform duration-500 group-hover:scale-x-150" />
            
            <p className="text-neutral-400 font-light leading-relaxed mb-6 text-sm md:text-base">
              {description}
            </p>

            <div className="flex items-center gap-2 text-[#D89E28] text-xs font-light uppercase tracking-widest">
              <span>Explore</span>
              <motion.svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
                animate={{ x: isHovered ? 5 : 0 }}
                transition={{ repeat: isHovered ? Infinity : 0, repeatType: "reverse", duration: 0.6 }}
              >
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

