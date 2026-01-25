"use client"

import React from "react"
import { motion } from "framer-motion"

export const TestimonialsColumn = (props: {
  className?: string
  testimonials: Array<{
    text: string
    image: string
    name: string
    role: string
  }>
  duration?: number
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, role }, i) => (
                <div className="p-10 rounded-3xl border border-gray-200 shadow-lg bg-white max-w-xs w-full" key={i}>
                  <div className="text-gray-800 font-medium">{text}</div>
                  <div className="h-px w-12 bg-[#D89E28] my-5"></div>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <div className="font-semibold tracking-tight leading-5 text-gray-900">{name}</div>
                      <div className="leading-5 text-gray-600 tracking-tight font-medium italic">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  )
}
