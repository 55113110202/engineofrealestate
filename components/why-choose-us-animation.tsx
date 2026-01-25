"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Search, TrendingUp, MapPin, BrainCircuit, ShieldCheck, UserCheck, FileCheck, Filter } from "lucide-react"
import Link from "next/link"

// Data for the advantages
const ownerAdvantages = [
    {
        id: "o1",
        title: "Post Your Property for Free",
        description: "List your property without any charges.",
        icon: FileCheck,
    },
    {
        id: "o2",
        title: "Controlled Listing for Data Accuracy",
        description: "Your listing goes through a structured verification process to ensure accuracy and quality.",
        icon: ShieldCheck,
    },
    {
        id: "o3",
        title: "Verified Listings – Human Touch",
        description: "Your property details are manually reviewed to improve trust and reduce fake or duplicate listings.",
        icon: UserCheck,
    },
    {
        id: "o4",
        title: "Market Insights",
        description: "Useful insights for owners on pricing, locality demand, and trends.",
        icon: TrendingUp,
    },
]

const seekerAdvantages = [
    {
        id: "s1",
        title: "Intelligent and Smart Filters",
        description: "Helps seekers find properties faster with AI-based matching and smart suggestions.",
        icon: Filter,
    },
    {
        id: "s2",
        title: "AI-Powered Search Capability",
        description: "Advanced AI search to discover properties across residential, commercial, and agricultural categories.",
        icon: Search,
    },
    {
        id: "s3",
        title: "Requirement Profiling",
        description: "Seekers can submit requirements and receive personalized property matches.",
        icon: BrainCircuit,
    },
    {
        id: "s5",
        title: "Verified Listings",
        description: "Ensures seekers browse only genuine, validated property postings.",
        icon: CheckCircle2,
    },
]

type ScreenSize = "xs" | "sm" | "md" | "lg" | "xl"

function getScreenSize(width: number): ScreenSize {
    if (width < 400) return "xs"
    if (width < 640) return "sm"
    if (width < 768) return "md"
    if (width < 1024) return "lg"
    return "xl"
}

const responsiveConfig = {
    xs: { radius: 110, centerSize: 85, nodeSize: 40, containerHeight: 462, labelWidth: 77, fontSize: "text-[10px]", iconSize: "w-[13px] h-[13px]" },
    sm: { radius: 132, centerSize: 97, nodeSize: 46, containerHeight: 528, labelWidth: 88, fontSize: "text-[11px]", iconSize: "w-[18px] h-[18px]" },
    md: { radius: 165, centerSize: 121, nodeSize: 53, containerHeight: 605, labelWidth: 99, fontSize: "text-[12px]", iconSize: "w-[18px] h-[18px]" },
    lg: { radius: 220, centerSize: 145, nodeSize: 62, containerHeight: 715, labelWidth: 121, fontSize: "text-[14px]", iconSize: "w-[22px] h-[22px]" },
    xl: { radius: 286, centerSize: 182, nodeSize: 70, containerHeight: 825, labelWidth: 143, fontSize: "text-[14px]", iconSize: "w-[26px] h-[26px]" },
}

export function WhyChooseUsAnimation() {
    const [screenSize, setScreenSize] = useState<ScreenSize>("xl")
    const [activeSet, setActiveSet] = useState<"owner" | "seeker">("owner")
    const [hoveredNode, setHoveredNode] = useState<string | null>(null)

    useEffect(() => {
        const checkSize = () => {
            setScreenSize(getScreenSize(window.innerWidth))
        }
        checkSize()
        window.addEventListener("resize", checkSize)
        return () => window.removeEventListener("resize", checkSize)
    }, [])

    useEffect(() => {
        const interval = setInterval(() => {
            if (!hoveredNode) {
                setActiveSet((prev) => (prev === "owner" ? "seeker" : "owner"))
            }
        }, 5000)
        return () => clearInterval(interval)
    }, [hoveredNode])

    return (
        <CircularAnimation
            screenSize={screenSize}
            activeSet={activeSet}
            hoveredNode={hoveredNode}
            setHoveredNode={setHoveredNode}
            setActiveSet={setActiveSet}
        />
    )
}

function CircularAnimation({
    screenSize,
    activeSet,
    hoveredNode,
    setHoveredNode,
    setActiveSet
}: {
    screenSize: ScreenSize
    activeSet: "owner" | "seeker"
    hoveredNode: string | null
    setHoveredNode: (id: string | null) => void
    setActiveSet: (set: "owner" | "seeker") => void
}) {
    const config = responsiveConfig[screenSize]
    const { radius, centerSize, nodeSize, containerHeight, labelWidth, fontSize, iconSize } = config
    const isMobile = screenSize === "xs" || screenSize === "sm" || screenSize === "md"

    // Clock positions: 12, 3, 6, 9
    const angles = [-90, 0, 90, 180]
    const currentData = activeSet === "owner" ? ownerAdvantages : seekerAdvantages

    // Calculate center position for SVG lines
    const [containerWidth, setContainerWidth] = useState(0)
    const containerRef = React.useRef<HTMLDivElement>(null)

    useEffect(() => {
        const updateWidth = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth)
            }
        }
        updateWidth()
        window.addEventListener("resize", updateWidth)
        return () => window.removeEventListener("resize", updateWidth)
    }, [])

    const centerX = containerWidth / 2
    const centerY = containerHeight / 2

    return (
        <div
            ref={containerRef}
            className="relative w-full flex items-center justify-center bg-white/50 rounded-2xl sm:rounded-3xl border border-neutral-100 shadow-sm transition-all duration-500"
            style={{ height: containerHeight }}
        >
            {/* Background Orbits */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className="rounded-full border border-dashed border-neutral-200 animate-[spin_60s_linear_infinite]"
                    style={{ width: radius * 2, height: radius * 2 }}
                />
                <div
                    className="absolute rounded-full border border-neutral-100"
                    style={{ width: radius * 1.4, height: radius * 1.4 }}
                />
            </div>

            {/* Central Hub */}
            <div
                className="relative z-20 bg-white rounded-full shadow-2xl flex items-center justify-center border-2 sm:border-4 border-[#fff9ee] p-2 sm:p-4"
                style={{ width: centerSize, height: centerSize }}
            >
                <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative w-full h-full"
                >
                    <img src="/pelistings.png" alt="PE Listings" className="w-full h-full object-contain" />
                </motion.div>
                <div className="absolute inset-0 bg-[#3066be]/5 rounded-full blur-xl -z-10" />
            </div>

            {/* Nodes */}
            <AnimatePresence>
                {currentData.map((item, i) => {
                    const angle = angles[i] * (Math.PI / 180)
                    const x = Math.cos(angle) * radius
                    const y = Math.sin(angle) * radius

                    return (
                        <OrbitNode
                            key={`${activeSet}-${item.id}`}
                            item={item}
                            x={x}
                            y={y}
                            size={nodeSize}
                            type={activeSet}
                            isHovered={hoveredNode === item.id}
                            onHover={setHoveredNode}
                            delay={i * 0.1}
                            isMobile={isMobile}
                            labelWidth={labelWidth}
                            fontSize={fontSize}
                            iconSize={iconSize}
                            angleIndex={i}
                        />
                    )
                })}
            </AnimatePresence>

            {/* Connection Lines (SVG Overlay) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
                <AnimatePresence>
                    {currentData.map((_, i) => {
                        const angle = angles[i] * (Math.PI / 180)
                        const lineEndX = centerX + Math.cos(angle) * (radius - (nodeSize / 2))
                        const lineEndY = centerY + Math.sin(angle) * (radius - (nodeSize / 2))
                        return (
                            <motion.line
                                key={`line-${activeSet}-${i}`}
                                x1={centerX}
                                y1={centerY}
                                x2={lineEndX}
                                y2={lineEndY}
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{ pathLength: 1, opacity: 0.3 }}
                                exit={{ pathLength: 0, opacity: 0 }}
                                transition={{ duration: 0.5 }}
                                stroke={activeSet === "owner" ? "#3066be" : "#3C3744"}
                                strokeWidth="1"
                                strokeDasharray="4 4"
                            />
                        )
                    })}
                </AnimatePresence>
            </svg>

            {/* Dynamic Labels - Left and Right with Animated Underlines */}
            <Link
                href="/list-property"
                className="absolute top-3 sm:top-6 lg:top-10 left-3 sm:left-6 lg:left-8 text-left z-40 px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-lg lg:text-2xl font-light transition-all duration-300 focus:outline-none"
                style={{
                    backgroundColor: activeSet === 'owner' ? '#3066be' : 'white',
                    color: activeSet === 'owner' ? 'white' : '#9CA3AF',
                    border: activeSet === 'owner' ? '2px solid #3066be' : '2px solid #e5e7eb',
                    boxShadow: 'none',
                    borderRadius: '0',
                }}
                onClick={() => setActiveSet('owner')}
                aria-label="Go to Property Listing page"
            >
                <div className="flex flex-col items-start">
                    <h3 className="leading-tight">
                        Property Listing
                    </h3>
                    <motion.div
                        className={`mt-2 sm:mt-3 h-0.5 sm:h-1 ${activeSet === 'owner' ? 'bg-white' : 'bg-neutral-200'
                            }`}
                        initial={false}
                        animate={{
                            width: activeSet === 'owner' ? '100%' : '0%',
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                </div>
            </Link>
            <Link
                href="/properties"
                className="absolute top-3 sm:top-6 lg:top-10 right-3 sm:right-6 lg:right-8 text-right z-40 px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-lg lg:text-2xl font-light transition-all duration-300 focus:outline-none"
                style={{
                    backgroundColor: activeSet === 'seeker' ? '#3C3744' : 'white',
                    color: activeSet === 'seeker' ? 'white' : '#9CA3AF',
                    border: activeSet === 'seeker' ? '2px solid #3C3744' : '2px solid #e5e7eb',
                    boxShadow: 'none',
                    borderRadius: '0',
                }}
                onClick={() => setActiveSet('seeker')}
                aria-label="Go to Property Search page"
            >
                <div className="flex flex-col items-end">
                    <h3 className="leading-tight">
                        Property Search
                    </h3>
                    <motion.div
                        className={`mt-2 sm:mt-3 h-0.5 sm:h-1 ml-auto ${activeSet === 'seeker' ? 'bg-white' : 'bg-neutral-200'
                            }`}
                        initial={false}
                        animate={{
                            width: activeSet === 'seeker' ? '100%' : '0%',
                        }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                </div>
            </Link>
        </div>
    )
}

function OrbitNode({
    item,
    x,
    y,
    size,
    type,
    isHovered,
    onHover,
    delay,
    isMobile,
    labelWidth,
    fontSize,
    iconSize,
    angleIndex,
}: {
    item: any
    x: number
    y: number
    size: number
    type: "owner" | "seeker"
    isHovered: boolean
    onHover: (id: string | null) => void
    delay: number
    isMobile: boolean
    labelWidth: number
    fontSize: string
    iconSize: string
    angleIndex: number
}) {
    const Icon = item.icon

    // Position labels based on angle: 0=top, 1=right, 2=bottom, 3=left
    const getLabelPosition = () => {
        switch (angleIndex) {
            case 0: // Top (12 o'clock) - label above
                return "bottom-full mb-1 sm:mb-2"
            case 1: // Right (3 o'clock) - label below
            case 2: // Bottom (6 o'clock) - label below
            case 3: // Left (9 o'clock) - label below
            default:
                return "top-full mt-1 sm:mt-2"
        }
    }

    return (
        <motion.div
            className="absolute z-30"
            style={{
                left: '50%',
                top: '50%',
                x: x - size / 2,
                y: y - size / 2,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ delay, duration: 0.5, type: "spring" }}
        >
            <div
                className="relative group flex flex-col items-center"
                onMouseEnter={() => !isMobile && onHover(item.id)}
                onMouseLeave={() => !isMobile && onHover(null)}
            >
                {/* The Node Circle */}
                <motion.div
                    animate={{
                        scale: isHovered ? 1.1 : 1,
                        backgroundColor: isHovered ? (type === "owner" ? "#3066be" : "#3C3744") : "#ffffff",
                        borderColor: type === "owner" ? "#3066be" : "#3C3744",
                    }}
                    style={{ width: size, height: size }}
                    className={`rounded-full border-2 flex items-center justify-center shadow-lg transition-colors duration-300 z-20 relative ${type === "owner" ? "text-[#3066be]" : "text-[#3C3744]"}`}
                >
                    <Icon className={`${iconSize} ${isHovered ? "text-white" : "currentColor"}`} />
                </motion.div>

                {/* Label */}
                <div
                    className={`absolute ${getLabelPosition()} pointer-events-none z-10 text-center`}
                    style={{ width: labelWidth }}
                >
                    <h4 className={`font-medium leading-tight ${fontSize} ${type === "owner" ? "text-[#3066be]" : "text-[#3C3744]"} break-words`}>
                        {item.title}
                    </h4>
                </div>

                {/* Tooltip on Hover */}
                <AnimatePresence>
                    {isHovered && !isMobile && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className={`absolute z-50 w-40 sm:w-48 p-2 sm:p-3 bg-white rounded-xl shadow-xl border border-neutral-100 pointer-events-none
                                ${angleIndex === 0 ? 'top-full mt-16' : angleIndex === 2 ? 'bottom-full mb-16' : 'top-full mt-8'}`}
                        >
                            <p className="text-[9px] sm:text-[10px] text-neutral-600 leading-relaxed text-center">{item.description}</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
