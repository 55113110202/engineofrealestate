"use client"

import React from "react"
import { motion } from "framer-motion"
import {
    Scale,
    Shield,
    FileText,
    Users,
    Briefcase,
    Gavel,
    Search,
    FileCheck,
    AlertCircle,
    ScrollText
} from "lucide-react"

const innerServices = [
    { name: "Legal Advisors", icon: Users },
    { name: "Consultants", icon: Briefcase },
    { name: "Advocates", icon: Scale },
    { name: "Review", icon: Search },
]

const outerServices = [
    { name: "Dispute Resolution", icon: Gavel },
    { name: "Document Drafting", icon: FileText },
    { name: "Disputes", icon: AlertCircle },
    { name: "Legal Review", icon: ScrollText },
]

export const LegalServicesAnimation = () => {
    return (
        <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden bg-transparent">
            {/* Background Glows */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-[#d6a642]/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#d6a642]/5 rounded-full blur-[60px] opacity-50" />
            </div>

            {/* Scalable Content Wrapper */}
            <div className="relative flex items-center justify-center scale-[0.55] sm:scale-75 md:scale-100 transition-transform duration-500">
                {/* Central Core */}
                <div className="relative z-20 flex flex-col items-center justify-center">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative w-28 h-28 bg-white/80 backdrop-blur-md rounded-full shadow-[0_0_40px_-10px_rgba(214,166,66,0.3)] flex items-center justify-center border border-white/50 z-20"
                    >
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-neutral-100 opacity-50" />
                        <Shield className="w-10 h-10 text-[#d6a642] relative z-10 drop-shadow-sm" strokeWidth={1.5} />

                        {/* Pulsing rings */}
                        {[1, 2, 3].map((i) => (
                            <motion.div
                                key={i}
                                className="absolute inset-0 rounded-full border border-[#d6a642]/20"
                                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0] }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: i * 0.5,
                                    ease: "easeInOut"
                                }}
                            />
                        ))}
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-6 text-[#d6a642] font-semibold tracking-[0.2em] text-xs uppercase bg-white/90 backdrop-blur px-4 py-1.5 rounded-full shadow-sm border border-[#d6a642]/10"
                    >
                        Legal Protection
                    </motion.div>
                </div>

                {/* Orbits */}
                <OrbitRing
                    services={innerServices}
                    radius={130}
                    duration={40}
                    direction={1}
                    className="z-10"
                />
                <OrbitRing
                    services={outerServices}
                    radius={220}
                    duration={50}
                    direction={-1}
                    className="z-10"
                />
            </div>
        </div>
    )
}

const OrbitRing = ({
    services,
    radius,
    duration,
    direction,
    className
}: {
    services: typeof innerServices,
    radius: number,
    duration: number,
    direction: 1 | -1,
    className?: string
}) => {
    return (
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${className}`}>
            {/* Orbit Path Line */}
            <div
                className="absolute rounded-full border border-dashed border-neutral-200/60"
                style={{ width: radius * 2, height: radius * 2 }}
            />

            <motion.div
                animate={{ rotate: direction * 360 }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
                className="absolute w-full h-full flex items-center justify-center"
            >
                {services.map((service, index) => {
                    const angle = (index / services.length) * 360
                    // Calculate position on the circle
                    // We use absolute positioning from the center

                    return (
                        <motion.div
                            key={service.name}
                            className="absolute top-1/2 left-1/2"
                            style={{
                                x: Math.cos((angle * Math.PI) / 180) * radius,
                                y: Math.sin((angle * Math.PI) / 180) * radius,
                            }}
                        >
                            {/* Counter-rotate the item so it stays upright */}
                            <motion.div
                                animate={{ rotate: direction * -360 }}
                                transition={{ duration, repeat: Infinity, ease: "linear" }}
                                className="flex flex-col items-center gap-2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto group cursor-pointer"
                            >
                                <div className="relative">
                                    <div className="w-14 h-14 bg-white rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)] border border-neutral-100 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_8px_30px_-5px_rgba(214,166,66,0.3)] group-hover:border-[#d6a642]/50 transition-all duration-300 z-10 relative">
                                        <service.icon className="w-6 h-6 text-neutral-400 group-hover:text-[#d6a642] transition-colors duration-300" strokeWidth={1.5} />
                                    </div>
                                    {/* Glow effect on hover */}
                                    <div className="absolute inset-0 bg-[#d6a642] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full" />
                                </div>

                                <span className="text-[11px] font-medium text-neutral-500 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm border border-neutral-100 whitespace-nowrap group-hover:text-[#d6a642] group-hover:border-[#d6a642]/20 transition-all duration-300">
                                    {service.name}
                                </span>
                            </motion.div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </div>
    )
}
