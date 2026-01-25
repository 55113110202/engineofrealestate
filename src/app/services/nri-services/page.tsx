import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { ServiceCard } from "@/components/service-card"
import { NRIPropertyPulse } from "@/components/nri-property-pulse/NRIPropertyPulse"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bot, Layers, Award, HelpCircle, Gavel, Building2, Search, Megaphone } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "NRI Services | PE Realtors Bengaluru & Karnataka",
  description:
    "Tailored NRI Property Management & Transaction Support. Manage, Maintain, Buy, Sell, or Rent Your Property in India — Without Travelling.",
  keywords: [
    "NRI property services",
    "NRI real estate Bengaluru",
    "NRI property investment",
    "NRI property management",
    "NRI legal services",
  ],
  openGraph: {
    title: "NRI Services | PE Realtors Bengaluru",
    description:
      "Tailored NRI Property Management & Transaction Support. Manage, Maintain, Buy, Sell, or Rent Your Property in India — Without Travelling.",
    url: "https://www.perealtors.com/services/nri-services",
    type: "website",
  },
  alternates: {
    canonical: "/services/nri-services",
  },
}

export default function NRIServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "NRI Real Estate Services",
    serviceType: "NRI Real Estate",
    description:
      "End-to-end NRI property support in Bengaluru and Karnataka: acquisition, management, legal, and compliance.",
    url: "https://www.perealtors.com/services/nri-services",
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
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">NRI Services</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Remote . Comprehensive
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Your </span>
                <span className="text-[#d6a642]">One-Stop, Comprehensive Platform for </span>
                <span className="text-white">Complete NRI Realty Solutions in India</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                We provide comprehensive legal support across property transactions, ownership issues, development activities, and dispute resolution. Our team ensures full legal compliance, reduces risks, and facilitates a smooth process from contract drafting to final closing.
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["NRI Property Care", "Legal Assistance", "Rental Management", "Sale Assistance", "Virtual Support", "Due Diligence", "Documentation Support"].map((item, index) => (
                    <Badge key={`${item}-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["NRI Property Care", "Legal Assistance", "Rental Management", "Sale Assistance", "Virtual Support", "Due Diligence", "Documentation Support"].map((item, index) => (
                    <Badge key={`${item}-dup-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                <Link
                  href="/reach-us"
                  className="inline-flex items-center justify-center bg-[#d6a642] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-light text-[#0b1119] hover:translate-y-[-2px] transition-transform"
                  style={{ borderRadius: 0 }}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advantage component */}
        <section className="pt-1.5 pb-6 sm:pt-3 sm:pb-12 lg:pt-7 lg:pb-16 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Illustration with Overlapping Glassmorphism Text */}
            <div className="flex justify-center mb-6 sm:mb-10 relative w-full px-0 sm:px-6 lg:px-10">
              <div className="w-full max-w-[900px] relative z-0">
                <NRIPropertyPulse />
              </div>

              {/* Glassmorphism Overlay Text */}
              <div className="absolute inset-0 flex items-end justify-center pb-6 md:pb-10 pointer-events-none z-10">
                <div className="backdrop-blur-lg bg-white/10 rounded-lg px-3 py-2 md:px-5 md:py-3 border border-white/20 shadow-2xl">
                  <h3 className="text-sm md:text-base lg:text-lg font-light text-[#2d2d2d] leading-tight text-center">
                    Stay abroad. Stay worry-free. <br className="hidden md:block" />
                    <span className="text-[#D89E28]">Your property in India is fully managed.</span>
                  </h3>
                </div>
              </div>
            </div>

            <div className="mb-10 px-4 sm:px-6 lg:px-10">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">NRI Benefits</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for NRI service ?
              </h2>
              <p className="text-sm sm:text-base text-[#2d2d2d]/70 italic mt-3">
                One stop Solution
              </p>
            </div>
            <div className="px-4 sm:px-6 lg:px-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    id: "01",
                    title: "End-to-End Property & Allied Services",
                    body: (
                      <>
                        Complete handling of your property in your absence, including inspections, maintenance, tenant management, and on-ground coordination
                      </>
                    )
                  },
                  {
                    id: "02",
                    title: "Local Representation",
                    body: (
                      <>
                        A trusted on-ground representative to act on your behalf, attend site visits, coordinate with authorities, and manage service providers.
                      </>
                    )
                  },
                  {
                    id: "03",
                    title: "Hassle-Free Transactions",
                    body: (
                      <>
                        Support for buying, selling, leasing, or transferring property—managed smoothly with proper documentation, due diligence, and verification.
                      </>
                    )
                  },
                  {
                    id: "04",
                    title: "Legal & Compliance Assurance",
                    body: (
                      <>
                        Guidance on all property-related legalities, title checks, encumbrance checks, and regulatory compliances to ensure safe and risk-free transactions.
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
          </div>
        </section>

        {/* Comprehensive Solutions */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-neutral-50 border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Comprehensive Solutions</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Our Services
              </h2>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  id: 1,
                  title: "Property Consultation",
                  description: "We provide expert guidance on property investment, property assessment, market analysis, and strategic planning to help you make confident, informed decision.",
                  link: "/services/property-consultation",
                },
                {
                  id: 2,
                  title: "Legal Services",
                  description: "Complete legal support for property transactions including documentation, title verification, and compliance.",
                  link: "/services/legal-services",
                },
                {
                  id: 3,
                  title: "Property Management Service",
                  description: "Comprehensive property management to protect your investment, maximize income, and minimize hassle.",
                  link: "/services/property-management",
                },
                {
                  id: 4,
                  title: "Property Sourcing Services",
                  description: "Property sourcing services identify and secure suitable real estate opportunities for buyers, investors, and developers.",
                  link: "/services/property-sourcing",
                },
                {
                  id: 5,
                  title: "Focused-Property Marketing",
                  description: "We market properties to attract qualified buyers and tenants, developing and executing tailored marketing strategies on your behalf.",
                  link: "/services/property-marketing",
                },
              ].map((service) => {
                const iconMap: Record<number, typeof HelpCircle> = {
                  1: HelpCircle,
                  2: Gavel,
                  3: Building2,
                  4: Search,
                  5: Megaphone,
                }
                const Icon = iconMap[service.id] || HelpCircle
                return (
                  <Link
                    key={service.id}
                    href={service.link}
                    className="group rounded-2xl border border-neutral-200 bg-white p-4 h-full transition-all duration-300 hover:border-[#d6a642] block flex flex-col"
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#d6a642]" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">
                          {service.title}
                        </div>
                        <AnimatedSubheaderLine />
                      </div>
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed mb-4 flex-grow">
                      {service.description}
                    </p>
                    <div className="text-xs uppercase tracking-[0.08em] text-[#d6a642] group-hover:text-[#C28E23] transition-colors mt-auto">
                      Learn More →
                    </div>
                  </Link>
                )
              })}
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
                    Questions about NRI property management, transactions, documentation, and services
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
                        question: "How can you help with NRI property management?",
                        answer: "We offer full-stack management: inspections, repairs, rent handling, tenant checks, and reporting. Our team handles everything on your behalf with complete transparency, ensuring your property is well-maintained and generating optimal returns without requiring your physical presence.",
                      },
                      {
                        question: "Do you help NRIs buy, sell, or rent property?",
                        answer: "Yes — from valuation to negotiation to closure. We provide end-to-end transaction support including property search, due diligence, legal documentation, negotiation, and final closure. Whether you're buying, selling, or renting, we handle the entire process remotely.",
                      },
                      {
                        question: "How do you manage the documentation?",
                        answer: "We assist with PoA, EC, Khata, sale deed, KYC, tax docs, and legal coordination. Our team ensures all documentation is properly prepared, verified, and filed. We coordinate with legal advisors, Sub-Registrar offices, and other authorities to complete all formalities on your behalf.",
                      },
                      {
                        question: "What is the expected timeline to sell or rent the property?",
                        answer: "Depending on demand & condition: Rent: 1–4 weeks, Sale: 30–90 days (market-dependent). We work efficiently to minimize time on market while ensuring you get the best value. Our marketing strategies and network help accelerate the process.",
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
              Ready to manage your property from anywhere in the world?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Contact us to take over your NRI property needs — from management to transactions — with complete transparency and peace of mind.
            </p>
            <Link
              href="/reach-us"
              className="inline-block border border-[#D89E28] text-[#D89E28] px-10 py-4 text-xs font-light uppercase tracking-[0.1em] hover:bg-[#D89E28] hover:text-white transition-all duration-300"
            >
              Get Started
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
