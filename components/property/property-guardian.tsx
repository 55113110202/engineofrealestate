"use client"

import React from "react"
import { motion } from "framer-motion"
import { Building2, Hand } from "lucide-react"

const services = [
    "Tenancy Management",
    "Maintenance & repair",
    "Legal and Contract",
    "Inspection & Compliance",
    "Painting and Cleaning",
    "Move-In / Move-Out Coordination",
]

export function PropertyGuardian() {
    return (
        <div className="w-full max-w-5xl mx-auto py-20 px-4 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 overflow-hidden">

            {/* Left Side: Graphic */}
            <div className="relative w-80 h-80 md:w-96 md:h-96 flex-shrink-0 flex items-center justify-center">
                {/* Animated Swooshes */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Outer Swoosh */}
                    <motion.path
                        d="M 70 10 C 90 30, 90 70, 70 90"
                        stroke="#9ca3af" // gray-400
                        strokeWidth="4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="drop-shadow-md"
                    />
                    {/* Inner Swoosh - Main */}
                    <motion.path
                        d="M 30 90 C 5 70, 5 30, 30 10"
                        stroke="#4b5563" // gray-600
                        strokeWidth="6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                        className="drop-shadow-lg"
                    />
                    {/* Secondary Inner Swoosh for depth */}
                    <motion.path
                        d="M 35 85 C 15 65, 15 35, 35 15"
                        stroke="#d1d5db" // gray-300
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
                    />
                </svg>

                {/* Central Icon */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
                    className="relative z-10 flex flex-col items-center justify-center text-[#1e3a8a]" // dark blue
                >
                    <div className="relative">
                        <Building2 className="w-24 h-24 md:w-32 md:h-32 text-[#1e293b]" strokeWidth={1.5} />
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1, duration: 0.5 }}
                            className="absolute -bottom-4 -left-4 text-[#1e293b]"
                        >
                            <Hand className="w-32 h-32 md:w-40 md:h-40 rotate-[-20deg] opacity-90" strokeWidth={1} />
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Right Side: List */}
            <div className="flex flex-col gap-4 md:gap-6 relative">
                {services.map((service, index) => {
                    // Calculate offset for curve effect
                    // Middle items (index 2, 3) should be closest to the left (smallest margin)
                    // Outer items (index 0, 5) should be furthest (largest margin)
                    const offset = Math.abs(index - 2.5) * 20; // 2.5 is the "center" index

                    return (
                        <motion.div
                            key={service}
                            initial={{ x: 50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.5 + (index * 0.1) }}
                            whileHover={{ scale: 1.05, x: 10 }}
                            className="relative group cursor-default"
                            style={{ marginLeft: `${offset}px` }}
                        >
                            <div className="bg-neutral-100 hover:bg-[#D89E28] transition-colors duration-300 px-6 py-3 rounded-full shadow-sm border border-neutral-200">
                                <span className="text-neutral-600 group-hover:text-white font-medium text-sm md:text-base whitespace-nowrap">
                                    {service}
                                </span>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}
