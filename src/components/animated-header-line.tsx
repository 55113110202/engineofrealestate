"use client"

import { motion } from "framer-motion"

export function AnimatedHeaderLine() {
  return (
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: "100%" }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-0.5 bg-[#d6a642] mt-2"
    />
  )
}

