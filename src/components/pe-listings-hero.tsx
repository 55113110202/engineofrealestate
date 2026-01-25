"use client"

import React, { useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

export function PEListingsHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Mouse parallax effect for subtle background movement
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const springConfig = { damping: 25, stiffness: 150 }
  const mouseX = useSpring(mousePosition.x, springConfig)
  const mouseY = useSpring(mousePosition.y, springConfig)

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[30vh] pt-24 pb-0 flex items-center justify-center overflow-hidden bg-white text-slate-900 perspective-1000"
    >
      {/* 1. Background Elements - Clean & Modern */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
        
        {/* Abstract Gold Shapes */}
        <motion.div 
          className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-[#D89E28]/20 to-transparent blur-3xl"
          style={{ x: useTransform(mouseX, (val) => val * 20), y: useTransform(mouseY, (val) => val * 20) }}
        />
        <motion.div 
          className="absolute bottom-[-10%] left-[-5%] w-[30vw] h-[30vw] rounded-full bg-gradient-to-tr from-[#D89E28]/10 to-transparent blur-3xl"
          style={{ x: useTransform(mouseX, (val) => val * -20), y: useTransform(mouseY, (val) => val * -20) }}
        />
      </div>

      {/* 2. Hero Content */}
      <motion.div 
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 md:px-12 text-center"
        style={{ y, opacity }}
      >
        {/* Small Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 md:mb-5 flex justify-center"
        >
          <div className="px-4 py-1.5 rounded-full border border-slate-200 bg-white/50 backdrop-blur-md shadow-sm flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D89E28]" />
            <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-slate-500 font-light">
              realty service ecosystem
            </span>
          </div>
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8 md:mb-10 relative flex justify-center"
        >
          <img 
            src="/pelistings.png" 
            alt="PE Listings Logo" 
            className="h-16 md:h-20 w-auto object-contain drop-shadow-xl"
          />
        </motion.div>


        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xs md:text-sm text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-6"
        >
          Experience the future of property transactions. <br className="hidden md:block"/>
          Seamless listings, intelligent analytics, and exclusive insights.
        </motion.p>


      </motion.div>
    </section>
  )
}