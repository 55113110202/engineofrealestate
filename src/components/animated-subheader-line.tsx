"use client"

import { motion, useAnimation } from "framer-motion"
import { useEffect, useRef, useState } from "react"

export function AnimatedSubheaderLine() {
  const controls = useAnimation()
  const lineRef = useRef<HTMLDivElement>(null)
  const [initialAnimationDone, setInitialAnimationDone] = useState(false)

  useEffect(() => {
    const line = lineRef.current
    if (!line) return

    const parentCard = line.closest('.group')
    if (!parentCard) return

    if (!initialAnimationDone) return

    const handleMouseEnter = () => {
      controls.start({ width: "100%", transition: { duration: 0.3, ease: "easeOut" } })
    }

    const handleMouseLeave = () => {
      controls.start({ width: "50%", transition: { duration: 0.3, ease: "easeOut" } })
    }

    parentCard.addEventListener('mouseenter', handleMouseEnter)
    parentCard.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      parentCard.removeEventListener('mouseenter', handleMouseEnter)
      parentCard.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [controls, initialAnimationDone])

  return (
    <motion.div
      ref={lineRef}
      initial={{ width: 0 }}
      whileInView={{ width: "50%" }}
      viewport={{ once: false, margin: "-100px" }}
      onAnimationComplete={() => {
        setInitialAnimationDone(true)
        controls.set({ width: "50%" })
      }}
      animate={initialAnimationDone ? controls : undefined}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="h-0.5 bg-[#d6a642] mt-1.5"
    />
  )
}

