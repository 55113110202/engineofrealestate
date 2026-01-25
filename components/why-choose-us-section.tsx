"use client"

import { Search, TrendingUp, CheckCircle2, MapPin, ArrowRight, ShieldCheck, BrainCircuit, LineChart, Map, Sparkles } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"
import Link from "next/link"
import { WhyChooseUsAnimation } from "@/components/why-choose-us-animation"

export function WhyChooseUsSection() {
  return (
    <section className="pt-12 pb-12 px-4 sm:px-6 lg:px-10 bg-white border-t border-neutral-200">
      <div className="max-w-7xl mx-auto">

        {/* Section Header - Centered */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4">
            <img src="/pelistings.png" alt="PE-Listings" className="h-12 md:h-16 lg:h-20 w-auto object-contain mx-auto" />
          </div>
          <div className="max-w-2xl space-y-3">
            <p className="text-neutral-600 text-sm leading-relaxed">
              A digital property listings platform where AI-driven accuracy meets trusted human touch and contextual judgment, ensuring every listing is verified, accurate, and complete.
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed">
              An AI-driven property discovery tool that evaluates customer requirement-profiling scores and generates curated property options with the highest match fit.
            </p>
          </div>
        </div>

        {/* Animation Section */}
        <div className="mt-8 overflow-hidden">
          <WhyChooseUsAnimation />
        </div>
      </div>
    </section>
  )
}


