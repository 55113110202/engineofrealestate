"use client"

import React from "react"
import { motion } from "framer-motion"
import {
    Shield,
    FileText,
    Users,
    Gavel,
    LucideIcon,
    ClipboardCheck,
    FileSignature,
    FileStack
} from "lucide-react"

const services = [
    { id: 1, name: "Legal Checks", icon: ClipboardCheck },
    { id: 2, name: "Agreements & Draft", icon: FileText },
    { id: 3, name: "Consultation", icon: Users },
    { id: 4, name: "Registration", icon: FileSignature },
    { id: 5, name: "Khatha & EC", icon: FileStack },
    { id: 6, name: "Dispute Resolution", icon: Gavel },
]

export const HexagonalHiveAnimation = () => {
    const boxSize = 100 // Size of each outer box
    const coreSize = boxSize * 1.25 // Center box is 25% bigger

    // Calculate distance from center to outer boxes
    const gap = 45
    const radius = (coreSize / 2) + (boxSize / 2) + gap

    // Positions for 6 items around the center (0,0) - evenly spaced at 60 degree intervals
    const positions = [
        { id: 1, x: 0, y: -radius },                                    // Top
        { id: 2, x: radius * Math.sin(Math.PI / 3), y: -radius * 0.5 }, // Top Right
        { id: 3, x: radius * Math.sin(Math.PI / 3), y: radius * 0.5 },  // Bottom Right
        { id: 4, x: 0, y: radius },                                     // Bottom
        { id: 5, x: -radius * Math.sin(Math.PI / 3), y: radius * 0.5 }, // Bottom Left
        { id: 6, x: -radius * Math.sin(Math.PI / 3), y: -radius * 0.5 },// Top Left
    ]

    return (
        <div className="relative w-full h-[450px] flex items-center justify-center overflow-hidden bg-transparent">
            {/* Background Ambience */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#d6a642]/5 rounded-full blur-[60px]" />
            </div>

            {/* Scalable Container */}
            <div className="relative w-full h-full flex items-center justify-center scale-[0.77] sm:scale-[0.9] md:scale-[1.05] transition-transform duration-500">
                {/* Connecting lines */}
                <svg
                    className="absolute pointer-events-none z-0"
                    style={{
                        width: '100%',
                        height: '100%',
                        overflow: 'visible',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                    }}
                    viewBox={`${-radius * 2} ${-radius * 2} ${radius * 4} ${radius * 4}`}
                    preserveAspectRatio="xMidYMid meet"
                >
                    {positions.map((pos, index) => {
                        return (
                            <motion.line
                                key={`line-${index}`}
                                x1={0}
                                y1={0}
                                x2={pos.x}
                                y2={pos.y}
                                stroke="#d6a642"
                                strokeWidth="2"
                                strokeOpacity="0.5"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.5 }}
                                transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                            />
                        )
                    })}
                </svg>

                {/* Central Core */}
                <SquareBox
                    x={0}
                    y={0}
                    size={coreSize}
                    icon={undefined}
                    label="Legal Services"
                    isCore={true}
                />

                {/* Service Nodes */}
                {services.map((service, index) => {
                    const pos = positions[index]

                    return (
                        <SquareBox
                            key={service.id}
                            x={pos.x}
                            y={pos.y}
                            size={boxSize}
                            icon={service.icon}
                            label={service.name}
                            isCore={false}
                        />
                    )
                })}
            </div>
        </div>
    )
}

interface SquareBoxProps {
    x: number
    y: number
    size: number
    icon?: LucideIcon
    label: string
    isCore: boolean
}

const SquareBox = ({
    x,
    y,
    size,
    icon: Icon,
    label,
    isCore,
}: SquareBoxProps) => {
    return (
        <div
            className="absolute flex items-center justify-center z-10"
            style={{
                width: size,
                height: size,
                transform: `translate(${x}px, ${y}px)`,
            }}
        >
            {/* Box Content */}
            <div
                className={`relative flex flex-col items-center justify-center text-center p-3 transition-all duration-300 ${isCore
                    ? "bg-gradient-to-br from-[#d6a642] to-[#b58b30] shadow-[0_0_30px_rgba(214,166,66,0.4)]"
                    : "bg-white border border-[#d6a642]"
                    }`}
                style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "16px",
                }}
            >
                {Icon && (
                    <Icon
                        className={`mb-2 ${isCore ? "w-10 h-10 text-white" : "w-8 h-8 text-[#d6a642]"}`}
                        strokeWidth={1.5}
                    />
                )}
                <span className={`font-medium leading-tight max-w-[95%] ${isCore ? "text-[15px] text-white/95" : "text-[13px] text-neutral-700"
                    }`}>
                    {label}
                </span>

                {/* Shimmer Effect for Core */}
                {isCore && (
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-2xl"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
                    />
                )}
            </div>
        </div>
    )
}
