import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { AnimatedVerticalLine } from "@/components/animated-vertical-line"
import { ServiceCard } from "@/components/service-card"
import { PropertySourcingFlow } from "@/components/property-sourcing-flow"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bot, Layers, Award, MessageCircle, ClipboardCheck, Target, Search, Camera, Image, Calendar, Handshake, CheckCircle } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "Property Sourcing Services | PE Realtors Bengaluru & Karnataka",
  description:
    "Property sourcing services identify and secure suitable real estate opportunities for buyers, investors, and developers. We leverage market expertise, local networks, and data-driven search techniques.",
  keywords: [
    "property sourcing Bengaluru",
    "property sourcing Karnataka",
    "real estate sourcing",
    "property investment opportunities",
    "off-market properties",
  ],
  openGraph: {
    title: "Property Sourcing Services | PE Realtors Bengaluru",
    description:
      "Property sourcing services identify and secure suitable real estate opportunities for buyers, investors, and developers.",
    url: "https://www.perealtors.com/services/property-sourcing",
    type: "website",
  },
  alternates: {
    canonical: "/services/property-sourcing",
  },
}

export default function PropertySourcingPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Property Sourcing Services",
    serviceType: "Property Sourcing",
    description:
      "End-to-end property sourcing in Bengaluru and Karnataka with curated options, due diligence, and negotiation support.",
    url: "https://www.perealtors.com/services/property-sourcing",
    areaServed: "Bengaluru, Karnataka",
    provider: {
      "@type": "Organization",
      name: "PE Realtors",
      url: "https://www.perealtors.com",
    },
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-white text-[#2d2d2d]">
      <Header />

      <main className="relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        {/* Hero */}
        <section className="relative overflow-hidden text-white px-4 sm:px-6 lg:px-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E]" aria-hidden />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,158,40,0.12),_transparent_60%)]" aria-hidden />
          <div className="relative max-w-6xl mx-auto pt-28 pb-16">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3 text-sm text-white/80">
                <div className="inline-flex items-center gap-2 sm:gap-3 rounded-full bg-white/5 border border-white/10 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur">
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#d6a642] animate-pulse" />
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">Property Sourcing</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Remote . Comprehensive
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Curated, need-based property options </span>
                <span className="text-white">tailored to </span>
                <span className="text-[#d6a642]">support smarter property decisions.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                With our extensive search capabilities, robust tools, market insights, strong local networks, and data-driven methods, we identify properties that align with your criteria, budget, and timeline. We curate options that simplify your property search and provide tailored recommendations and suggestions.
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["Property Search", "Market Analysis", "Network Access", "Due Diligence", "Property Curation", "Investment Opportunities"].map((item, index) => (
                    <Badge key={`${item}-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["Property Search", "Market Analysis", "Network Access", "Due Diligence", "Property Curation", "Investment Opportunities"].map((item, index) => (
                    <Badge key={`${item}-dup-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-4 text-sm text-white/80">
                <span className="text-xs sm:text-sm text-white/70">
                  Scope - All properties type | Primary and Secondary Market
                </span>
              </div>
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                <Link
                  href="/reach-us"
                  className="inline-flex items-center justify-center bg-[#d6a642] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-light text-[#0b1119] hover:translate-y-[-2px] transition-transform"
                  style={{ borderRadius: 0 }}
                >
                  Start your search
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advantage component */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Flow Illustration */}
            <div className="flex justify-center mb-6">
              <div className="w-full max-w-[1350px]">
                <PropertySourcingFlow />
              </div>
            </div>
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Search Assistance Benefits</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for Property Sourcing service ?
              </h2>
              <p className="text-sm sm:text-base text-[#2d2d2d]/70 italic mt-3">
                Faster Shortlisting, Faster Deals
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  id: "01",
                  title: "Access to More & Better Property Options",
                  body: (
                    <>
                      Gain curated property choices—far beyond what online listings offer—through market insights, networks, and on-ground scouting.
                    </>
                  )
                },
                {
                  id: "02",
                  title: "Saves Time & Eliminates Random Searching",
                  body: (
                    <>
                      No more endless browsing. Get filtered, relevant options aligned with your needs, budget, and goals.
                    </>
                  )
                },
                {
                  id: "03",
                  title: "Expert Requirement Profiling",
                  body: (
                    <>
                      Your requirements are analyzed and fine-tuned to ensure you get the most accurate property matches.
                    </>
                  )
                },
                {
                  id: "04",
                  title: "Local Market Knowledge & On-Ground Expertise",
                  body: (
                    <>
                      Benefit from local insights, area intelligence, and real-time property condition checks that online portals cannot provide.
                    </>
                  )
                },
              ].map((item, index) => (
                <ServiceCard
                  key={item.title}
                  id={item.id}
                  title={item.title}
                  body={item.body}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Things we do */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-neutral-50 border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Things we do</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">Our comprehensive sourcing process.</h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <AnimatedVerticalLine />

              <div className="pl-8 md:pl-12 space-y-10">
                {/* Step 1 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 1 - Requirement Profiling</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <MessageCircle className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">We love to hear from you</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Listen to you to know what you need.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <ClipboardCheck className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Requirement Profiling</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Dedicated consultation to define your objectives, investment criteria, budget, yield/return targets, risk tolerance and timelines.</p>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 2 - Search Properties</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Target className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Define sourcing channels and build strategy</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Focused efforts to source.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Search className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Market research and scouting</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Continuous market monitoring, off-market search, and neighborhood analysis to find suitable properties and communities.</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 3 - Prepare Property Presentation</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Camera className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Professional photography and video</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Including virtual tours and drone imagery to showcase your property in its best light.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Image className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Prepare Post, Brochures, cards and Infographs</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Prepare for marketing content to reach the targeted audience.</p>
                    </div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 4 - Scheduling and Visit Facilitation</h3>
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Schedule and facilitate property visits and Briefing</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Based on the customer availability schedule the visit and brief.</p>
                    </div>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 5 - Drive Negotiation</h3>
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Handshake className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Facilitate on the negotiation</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Liaisoning with the buyer and seller to facilitate for the negotiation.</p>
                    </div>
                  </div>
                </div>

                {/* Step 6 */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 6 - Play Consultant, Modulator and Co-ordinator Role</h3>
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Confirmation to Closure</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">List of set of activities to be performed to complete the required process.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>


        {/* Unique Value Propositions */}
        <section className="py-24 px-4 sm:px-6 lg:px-10 bg-neutral-50 border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-16 text-left">
              <span className="text-xs uppercase tracking-[0.2em] text-[#d6a642] font-semibold">Why Choose Us</span>
              <h2 className="text-3xl sm:text-4xl font-light mt-3 text-[#2d2d2d]">
                What Makes PE-Realtors Truly Unique
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {/* OnePlaceOneView - Large Card */}
              <div className="group lg:col-span-3 rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100 hover:border-[#d6a642]/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d6a642]/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                  <div className="h-16 mb-6 flex items-center justify-center">
                    <img
                      src="/oneplaceoneview (1).png"
                      alt="OnePlaceOneView"
                      className="h-full w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="w-full max-w-md mx-auto text-left">
                    <h3 className="text-lg font-medium text-[#2d2d2d] mb-1">Unified Realty Service Platform</h3>
                    <div className="my-2 w-full">
                      <AnimatedSubheaderLine />
                    </div>
                    <p className="text-neutral-600 leading-relaxed">
                      Unified platform to Log, view and manage all realty services online with a single consolidated view.
                    </p>
                  </div>
                </div>
              </div>

              {/* PEListing - Large Card */}
              <div className="group lg:col-span-3 rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100 hover:border-[#d6a642]/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d6a642]/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                  <div className="h-16 mb-6 flex items-center justify-center">
                    <img
                      src="/pelistings.png"
                      alt="PEListing"
                      className="h-full w-auto object-contain transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="w-full max-w-md mx-auto text-left">
                    <h3 className="text-lg font-medium text-[#2d2d2d] mb-1">Premium Listings & Insights</h3>
                    <div className="my-2 w-full">
                      <AnimatedSubheaderLine />
                    </div>
                    <p className="text-neutral-600 leading-relaxed">
                      Seamless listings, intelligent search, and premium insights to find exactly what you need.
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech- and AI-Driven Service Excellence */}
              <div className="group lg:col-span-2 rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100 hover:border-[#d6a642]/30">
                <div className="w-12 h-12 rounded-2xl bg-[#d6a642]/10 text-[#d6a642] flex items-center justify-center mb-6 group-hover:bg-[#d6a642] group-hover:text-white transition-colors duration-300">
                  <Bot className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-[#2d2d2d] mb-1">Tech & AI Driven</h3>
                <div className="my-2 w-full">
                  <AnimatedSubheaderLine />
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Professional team leveraging AI and defined processes to deliver consistent quality service.
                </p>
              </div>

              {/* Your one-stop solution */}
              <div className="group lg:col-span-2 rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100 hover:border-[#d6a642]/30">
                <div className="w-12 h-12 rounded-2xl bg-[#d6a642]/10 text-[#d6a642] flex items-center justify-center mb-6 group-hover:bg-[#d6a642] group-hover:text-white transition-colors duration-300">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-[#2d2d2d] mb-1">One-Stop Solution</h3>
                <div className="my-2 w-full">
                  <AnimatedSubheaderLine />
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Comprehensive support including Real Estate, Legal, Auditing, Loan Assistance & Compliance.
                </p>
              </div>

              {/* Qualified Professionals */}
              <div className="group lg:col-span-2 rounded-3xl bg-white p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-neutral-100 hover:border-[#d6a642]/30">
                <div className="w-12 h-12 rounded-2xl bg-[#d6a642]/10 text-[#d6a642] flex items-center justify-center mb-6 group-hover:bg-[#d6a642] group-hover:text-white transition-colors duration-300">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-medium text-[#2d2d2d] mb-1">Qualified Experts</h3>
                <div className="my-2 w-full">
                  <AnimatedSubheaderLine />
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  RERA Consultants, Advocates, Legal Consultants, and Structural Consultants at your service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative w-full pt-6 pb-6 md:pt-8 md:pb-8 overflow-hidden bg-white border-t border-neutral-200">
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

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column - Header */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <h2 className="text-2xl sm:text-3xl font-light text-[#2d2d2d] leading-tight">
                    Frequently<br />
                    <span className="italic">Asked Questions</span>
                  </h2>

                  <div className="w-32 h-1 bg-[#D89E28]" style={{ transform: 'skewX(-15deg)' }} />

                  <p className="text-base text-gray-600 leading-relaxed max-w-lg">
                    Questions about property sourcing, off-market properties, due diligence, and portfolio sourcing
                  </p>
                </div>

                {/* CTA Button */}
                <Link
                  href="/reach-us"
                  className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#D89E28] text-white text-xs md:text-sm uppercase tracking-wider rounded-lg transition-colors group"
                >
                  <span>Any questions? Reach out</span>
                  <svg className="w-3 h-3 md:w-4 md:h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </Link>
              </div>

              {/* Right Column - Accordion */}
              <div className="w-full">
                <div
                  className="bg-white backdrop-blur-sm border-2 border-gray-200 p-8"
                  style={{
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <Accordion type="single" collapsible className="w-full space-y-2">
                    {[
                      {
                        question: "What is property sourcing and how does it work?",
                        answer: "Property sourcing involves identifying and securing suitable real estate opportunities that match your specific criteria. We leverage market expertise, local networks, and data-driven search techniques to find properties that align with your investment criteria, business requirements, budget, and timeline. Our process includes requirement profiling, market research, due diligence, and negotiation support.",
                      },
                      {
                        question: "What are off-market properties and how do you access them?",
                        answer: "Off-market properties are opportunities not publicly advertised, including pocket listings, developer releases, and network-sourced deals. We access these through our extensive local networks, relationships with developers, and industry connections. These exclusive opportunities often offer better value and less competition than publicly listed properties.",
                      },
                      {
                        question: "What is requirement profiling?",
                        answer: "Requirement profiling is a detailed consultation process where we define your objectives, preferred locations, budget constraints, yield/return targets, risk tolerance, and timelines. This comprehensive understanding helps us identify properties that precisely match your needs and investment goals.",
                      },
                      {
                        question: "Do you help with due diligence?",
                        answer: "Yes, we provide comprehensive due diligence and feasibility analysis including preliminary financial modelling, comparable sales analysis, title and zoning checks, and risk assessment. This ensures you make informed decisions and avoid potential issues before completing a transaction.",
                      },
                      {
                        question: "Can you help with portfolio sourcing?",
                        answer: "Absolutely. We specialize in portfolio sourcing and scaling, helping you curate multiple assets for portfolio growth. We coordinate acquisition timelines, provide diversification planning, and ensure all properties align with your strategic investment goals for optimal portfolio performance.",
                      },
                    ].map((faq, index) => (
                      <AccordionItem
                        key={index}
                        value={`faq-${index}`}
                        className="border-l-4 border-[#D89E28] bg-white backdrop-blur-sm overflow-hidden"
                        style={{
                          boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.05)'
                        }}
                      >
                        <AccordionTrigger
                          className="px-6 py-5 text-left text-black hover:no-underline group"
                        >
                          <span className="text-sm font-light text-black group-hover:text-[#D89E28] transition-colors flex-1">
                            {faq.question}
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 text-sm text-black/70 leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#2d2d2d] text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-light mb-8 leading-tight">
              Ready to find your perfect property?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Share your investment goals, preferred locations, and budget, and we'll leverage our market expertise and networks to find opportunities that match your criteria and timeline.
            </p>
            <Link
              href="/reach-us"
              className="inline-block border border-[#D89E28] text-[#D89E28] px-10 py-4 text-xs font-light uppercase tracking-[0.1em] hover:bg-[#D89E28] hover:text-white transition-all duration-300"
            >
              START YOUR SEARCH
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

