"use client"

import { motion } from "framer-motion"

interface ServiceCardProps {
  id: string
  title: string
  subtitle?: string
  body: React.ReactNode
  index: number
}

export function ServiceCard({ id, title, subtitle, body, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative h-full min-h-[320px] rounded-3xl overflow-hidden bg-[#44444E] border border-white/5 transition-all duration-500 hover:border-[#D89E28]/50 w-full max-w-full"
    >
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#3a3a3a] to-[#2d2d2d]" />
        
        {/* Gold Glow on Hover */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,_rgba(216,158,40,0.15),_transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] opacity-20" />
        
        {/* Large ID watermark */}
        <div className="absolute -top-10 -right-10 text-[12rem] font-light text-white/[0.02] select-none pointer-events-none">
          {id}
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full p-4 sm:p-6 md:p-8 flex flex-col overflow-hidden">
        {/* Top Section */}
        <div className="w-full min-w-0">
          <div className="text-4xl font-light text-white/10 mb-4">{id}</div>
          <div className="text-[19.8px] sm:text-[22px] font-light text-[#d6a642] mb-2 break-words">
            {title}
            {subtitle && <span> {subtitle}</span>}
          </div>
          <div className="h-px w-12 bg-[#D89E28] mb-4 transform origin-left transition-transform duration-500 group-hover:scale-x-150" />
          <p className="text-sm text-white leading-relaxed break-words overflow-wrap-anywhere">
            {body}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

