"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface ServiceItem {
  id: number
  title: string
  image: string
  description: string
  link?: string
}

interface ServicesSectionProps {
  services?: ServiceItem[]
}

const defaultServices: ServiceItem[] = [
  {
    id: 1,
    title: "Property Consultation",
    image: "/partners/consultant1.svg",
    description:
      "Expert guidance on property investment, assessment, market analysis, and strategic planning. Get personalized recommendations aligned with your financial goals.",
    link: "/services/property-consultation",
  },
  {
    id: 2,
    title: "Legal Services",
    image: "/legal.svg",
    description:
      "Complete legal support for property transactions including documentation, title verification, and compliance.",
    link: "/services/legal-services",
  },
  {
    id: 3,
    title: "Property Management",
    image: "/pms.svg",
    description:
      "Comprehensive property management to protect your investment, maximize income, and minimize hassle.",
    link: "/services/property-management",
  },
  {
    id: 4,
    title: "Property Sourcing",
    image: "/sourcing.svg",
    description:
      "Identify and secure suitable real estate opportunities. We leverage market expertise, local networks, and data-driven search to find properties matching your criteria.",
    link: "/services/property-sourcing",
  },
  {
    id: 5,
    title: "Focused Marketing",
    image: "/partners/marketing1.svg",
    description:
      "Attract qualified buyers and tenants with tailored marketing strategies across primary and secondary markets.",
    link: "/services/property-marketing",
  },
  {
    id: 6,
    title: "NRI Services",
    image: "/nri2.svg",
    description:
      "Comprehensive realty solutions for NRIs. Manage, maintain, buy, sell, or rent property without being in India.",
    link: "/services/nri-services",
  },
]

export function ServicesSection({ services = defaultServices }: ServicesSectionProps) {
  return (
    <section className="pt-12 pb-24 bg-neutral-50 relative overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute w-64 h-64 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '50%', right: '20%', animationDuration: '12s', animationDelay: '4s' }} />
        <div className="absolute w-80 h-80 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #F4D03F 0%, transparent 70%)', top: '70%', left: '30%', animationDuration: '14s', animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header */}
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
          <div className="mb-6">
            <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
              Our Services
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#2d2d2d] leading-tight mb-4">
            Comprehensive<br />
            <span className="italic">Solutions</span>
          </h2>
          <div className="w-24 md:w-32 h-1 bg-[#D89E28] mb-6" style={{ transform: 'skewX(-15deg)' }} />
          <p className="text-base text-gray-600 leading-relaxed max-w-lg">
            A collection of bespoke real estate services designed for the modern visionary.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            // Alternating layout: 
            // Row 1: Equal (1) - Equal (1)
            // Row 2: Equal (1) - Equal (1)
            // Row 3: Equal (1) - Equal (1)
            const isLarge = index === 0 || index === 3 || index === 5;

            return (
              <Link
                key={service.id}
                href={service.link || '#'}
                className={`group relative overflow-hidden rounded-3xl bg-white border border-neutral-200 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-[#D89E28]/30 flex flex-col h-full md:col-span-1`}
              >
                {/* Grid Pattern Background - Overlay on whole card */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

                {/* Arrow Icon - Top Right */}
                <div className="absolute top-6 right-6 z-30 p-2 rounded-full border border-neutral-200 text-neutral-400 group-hover:border-[#D89E28] group-hover:text-[#D89E28] transition-colors duration-300 bg-white/80 backdrop-blur">
                  <ArrowUpRight className="w-5 h-5" />
                </div>

                {/* Image Showcase Area - Top Half */}
                <div className="relative h-[300px] w-full flex items-center justify-center overflow-hidden transition-colors duration-500">
                  <div className="w-64 h-64 transition-transform duration-700 group-hover:scale-110">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-contain"
                      width={256}
                      height={256}
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Content Area - Bottom Half */}
                <div className="p-8 flex flex-col flex-grow bg-white relative z-20">
                  <div className="relative w-fit mb-3">
                    <h3 className="text-2xl font-medium text-[#2d2d2d] group-hover:text-[#D89E28] transition-colors">
                      {service.title}
                    </h3>
                    <div className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#D89E28] transition-all duration-500 ease-out group-hover:w-full" />
                  </div>

                  <p className="text-sm text-neutral-600 leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Explore Line */}
                  <div className="pt-4 border-t border-neutral-100 group-hover:border-[#D89E28]/20 transition-colors flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-xs font-medium text-neutral-400 group-hover:text-[#D89E28] transition-colors uppercase tracking-wider">
                      <span>Explore</span>
                      <div className="h-px w-8 bg-current transition-all duration-300 group-hover:w-16" />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
