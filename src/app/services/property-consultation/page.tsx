import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { AnimatedVerticalLine } from "@/components/animated-vertical-line"
import { ServiceCard } from "@/components/service-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bot, Layers, Award, ShoppingCart, TrendingDown, Clock, FileText, ShieldCheck, Gavel, FileCheck, Calculator, DollarSign, Home, Building2, MapPin, Users, HelpCircle, Wrench } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "Property Consultation Services | PE Realtors Bengaluru & Karnataka",
  description:
    "Expert guidance on property investment, market analysis, and strategic planning. Make confident decisions with PE Realtors' comprehensive market insights.",
  alternates: {
    canonical: "/services/property-consultation",
  },
  keywords: [
    "property consultation",
    "real estate investment advice",
    "market analysis Bengaluru",
    "property valuation",
    "portfolio strategy",
  ],
  openGraph: {
    title: "Property Consultation Services | PE Realtors Bengaluru",
    description:
      "Expert guidance on property investment, assessment, and strategic planning to help you make confident, informed decisions.",
    url: "https://www.perealtors.com/services/property-consultation",
    type: "website",
  },
}

export default function PropertyConsultationPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Property Consultation Services",
    serviceType: "Property Consultation",
    description:
      "Expert guidance on property investment, market analysis, and strategic planning. Make confident decisions with PE Realtors' comprehensive market insights.",
    url: "https://www.perealtors.com/services/property-consultation",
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
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">Property Consultation</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Strategic . Insightful
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Consult to get answers </span>
                <span className="text-[#d6a642]">to your real estate queries </span>
                <span className="text-[#d6a642]">for informed decisions.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                Expert guidance for well-informed real estate decisions. We analyze your needs, financial goals, preferred locations, and long-term plans to provide accurate, strategic advice. We assess market trends, pricing, legal factors, and potential risks to help you choose the right property with confidence.
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["Investment Analysis", "Asset Allocation Advice", "Sale / Rent / Hold Decision", "Property Valuation", "Tax and Regulatory Advice"].map((item, index) => (
                    <Badge key={`${item}-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["Investment Analysis", "Asset Allocation Advice", "Sale / Rent / Hold Decision", "Property Valuation", "Tax and Regulatory Advice"].map((item, index) => (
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
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advantage component */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Illustration */}
            <div className="flex justify-center mb-6">
              <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[600px] h-auto">
                <defs>
                  <linearGradient id="platformSide" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: "#8B6914", stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: "#B8860B", stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: "#8B6914", stopOpacity: 1 }} />
                  </linearGradient>
                  <radialGradient id="platformTop" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                    <stop offset="0%" style={{ stopColor: "#F7D878", stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: "#C59828", stopOpacity: 1 }} />
                  </radialGradient>
                </defs>
                <g transform="translate(0, 50)">
                  <path d="M 100 250 L 100 275 A 200 40 0 0 0 500 275 L 500 250 A 200 40 0 0 1 100 250" fill="url(#platformSide)" />
                  <ellipse cx="300" cy="250" rx="200" ry="40" fill="url(#platformTop)" />
                </g>
                <g fill="#000000">
                  <rect x="190" y="240" width="5" height="45" rx="2" />
                  <path d="M 175 285 L 210 285" stroke="black" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="175" cy="290" r="4" />
                  <circle cx="192" cy="290" r="4" />
                  <circle cx="210" cy="290" r="4" />
                  <path d="M 190 240 Q 180 240 175 220 L 170 180" stroke="black" strokeWidth="6" fill="none" />
                  <path d="M 175 220 L 170 180" stroke="black" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 180 240 L 225 240" stroke="black" strokeWidth="10" strokeLinecap="round" />
                </g>
                <g fill="#000000">
                  <rect x="405" y="240" width="5" height="45" rx="2" />
                  <path d="M 390 285 L 425 285" stroke="black" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="390" cy="290" r="4" />
                  <circle cx="408" cy="290" r="4" />
                  <circle cx="425" cy="290" r="4" />
                  <path d="M 410 240 Q 420 240 425 220 L 430 180" stroke="black" strokeWidth="6" fill="none" />
                  <path d="M 425 220 L 430 180" stroke="black" strokeWidth="14" strokeLinecap="round" />
                  <path d="M 380 240 L 420 240" stroke="black" strokeWidth="10" strokeLinecap="round" />
                </g>
                <g fill="none" stroke="#000000" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="200" cy="140" r="18" fill="black" stroke="none" />
                  <path d="M 200 165 L 195 240" />
                  <path d="M 195 240 L 245 235 L 255 285" />
                  <path d="M 200 175 L 225 220 L 255 225" strokeWidth="12" />
                </g>
                <g fill="none" stroke="#000000" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="400" cy="140" r="18" fill="black" stroke="none" />
                  <path d="M 400 165 L 405 240" />
                  <path d="M 405 240 L 355 235 L 345 285" />
                  <path d="M 400 175 L 360 200 L 320 195" strokeWidth="12" />
                  <path d="M 400 175 L 365 215 L 325 215" strokeWidth="12" />
                </g>
                <g transform="translate(300, 100)">
                  <circle cx="0" cy="0" r="45" fill="black" />
                  <path d="M 25 25 L 60 60 L 20 40 Z" fill="black" />
                  <line x1="-22" y1="-12" x2="22" y2="-12" stroke="white" strokeWidth="5" strokeLinecap="round" />
                  <line x1="-22" y1="2" x2="22" y2="2" stroke="white" strokeWidth="5" strokeLinecap="round" />
                  <line x1="-22" y1="16" x2="22" y2="16" stroke="white" strokeWidth="5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">The consultation advantage</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for Property Consultation?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  id: "01",
                  title: "Expert Guidance",
                  body: (
                    <>
                      Get clarity on complex real estate questions with insights from industry professionals who understand market trends, legal norms, and investment strategies.
                    </>
                  )
                },
                {
                  id: "02",
                  title: "Informed Decision-Making",
                  body: (
                    <>
                      No more guesswork! Get clear, expert-backed recommendations to make confident, informed property decisions.
                    </>
                  )
                },
                {
                  id: "03",
                  title: "Clarity on Legal & Compliance Matters",
                  body: (
                    <>
                      Get accurate property valuation and pricing guidance based on comparable sales and current market conditions. Understand the required documents, approvals, and verification checks to ensure your transaction is safe, compliant, and risk-free.
                    </>
                  )
                },
                {
                  id: "04",
                  title: "Investment Strategy",
                  body: (
                    <>
                      Understand yield potential, appreciation trends, and market performance, and get expert guidance on ROI, rental yields, capital appreciation, and location insights to optimize your real estate portfolio.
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
            <div className="mb-10">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Things we do</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">What would you like to ask?</h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <AnimatedVerticalLine />

              <div className="pl-8 md:pl-12">
                <Accordion type="single" collapsible className="w-full space-y-4">
                  {/* Step 1 - Buy / Sell / Hold Advisory Services */}
                  <AccordionItem value="buy-sell-hold" className="border border-neutral-200 bg-white rounded-2xl overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Buy / Sell / Hold Advisory Services</h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <ShoppingCart className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Buy</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Is this the right time to buy in this location?</li>
                            <li>• Is the asking price fair compared to similar properties?</li>
                            <li>• What is the expected appreciation and rental potential?</li>
                            <li>• Are there any legal or title issues?</li>
                            <li>• Does this property fit my long‑term needs and budget?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <TrendingDown className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Sell</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Is this the right time to sell, or should I wait?</li>
                            <li>• What is the realistic market value of my property?</li>
                            <li>• What improvements could increase my selling price?</li>
                            <li>• How long might it take to sell?</li>
                            <li>• What are the tax implications of selling now?</li>
                            <li>• Should I sell as‑is or invest in renovation first?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Clock className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Hold</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Should I hold the property for better appreciation?</li>
                            <li>• Is it more beneficial to rent out or keep it vacant?</li>
                            <li>• Are the returns (rent + appreciation) beating alternative investments?</li>
                            <li>• What are the risks of holding (regulation, maintenance, locality changes)?</li>
                            <li>• When would be the optimal time or trigger to sell?</li>
                          </ul>
                        </div>
                        <div className="rounded-2xl border border-neutral-200 bg-white p-4 md:col-span-2 lg:col-span-3">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <HelpCircle className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Buy vs Sell vs Hold</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• What is the impact of each option on my cash flow and taxes?</li>
                            <li>• Which option best aligns with my financial goals (income vs growth)?</li>
                            <li>• How will interest rate changes affect my decision?</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Step 2 - Documentation and Registration Advisory Services */}
                  <AccordionItem value="documentation" className="border border-neutral-200 bg-white rounded-2xl overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Documentation and Registration Advisory Services</h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Title & Ownership</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Is the property title clear and marketable?</li>
                            <li>• Are all previous sale deeds and link documents available?</li>
                            <li>• Is the sale deed drafted correctly and as per the agreement?</li>
                            <li>• Is the property registered in the current owner's name?</li>
                            <li>• Are there any mortgages, charges, or encumbrances on the property?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <FileCheck className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Certificates & Records</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Has the Encumbrance Certificate (EC) been obtained and verified?</li>
                            <li>• Are khata / mutation / municipal records updated in the owner's name?</li>
                            <li>• Are building approvals and layout sanctions in place from authorities?</li>
                            <li>• Is the occupancy/completion certificate available (for completed buildings)?</li>
                            <li>• Are all tax receipts (property tax, betterment charges, etc.) paid and updated?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Gavel className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Legal & Disputes</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Are there any pending legal disputes or litigations on the property?</li>
                            <li>• Are power of attorney documents (if any) valid and properly registered?</li>
                            <li>• Are all required IDs, PAN, and address proofs in order for registration?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Registration Process</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• What are the stamp duty and registration charges payable?</li>
                            <li>• What documents do I need to carry to the sub‑registrar office?</li>
                            <li>• How is the property measurement verified against the documents?</li>
                            <li>• How long will registration and mutation processes take?</li>
                            <li>• After registration, what updates are needed with banks, society, and authorities?</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Step 3 - NRI Specific Advisory Services */}
                  <AccordionItem value="nri-specific" className="border border-neutral-200 bg-white rounded-2xl overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">NRI Specific Advisory Services</h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Building2 className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Management</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• How can I manage my property in India while living abroad?</li>
                            <li>• Who will handle rent collection, deposits, and rent agreements for me?</li>
                            <li>• How are property inspections, maintenance, and repairs managed remotely?</li>
                            <li>• Can you help with tenant search, background checks, and onboarding?</li>
                            <li>• How will I receive regular updates and reports on my property?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Calculator className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Tax & Compliance</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• What are my tax obligations in India on rent/sale as an NRI?</li>
                            <li>• How is TDS on rent and sale handled for NRIs?</li>
                            <li>• Can you support with CA certificates, tax filing, and repatriation of funds?</li>
                            <li>• Will you help with compliance under FEMA/RBI rules for NRI property transactions?</li>
                            <li>• How can I repatriate sale proceeds or rental income to my country of residence?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Documentation & Registration</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• What documents do I need as an NRI to buy or sell property in India?</li>
                            <li>• Can you assist with power of attorney creation and registration?</li>
                            <li>• How will you handle registration and documentation if I'm not in India?</li>
                            <li>• Can you help with resolving legal disputes or title issues for my property?</li>
                            <li>• Do you provide assistance in regularizing / updating property records (khata, mutation, etc.)?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Home className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Operations</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• How do you manage vacant properties (security, upkeep, utilities)?</li>
                            <li>• Can you support with property valuation and market assessment for sale?</li>
                            <li>• What are your service charges and how are they billed for NRIs?</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Step 4 - Property Management Advisory */}
                  <AccordionItem value="property-management" className="border border-neutral-200 bg-white rounded-2xl overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Property Management Advisory</h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Users className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Tenant Management</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• How do I find and screen reliable tenants?</li>
                            <li>• Who will handle rent collection, deposits, and rent increases?</li>
                            <li>• What process is followed for lease agreements, renewals, and exits?</li>
                            <li>• How are damages, deductions, and security deposits settled?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Wrench className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Maintenance & Operations</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• How are maintenance requests and repairs managed?</li>
                            <li>• How often will property inspections be done, and what is checked?</li>
                            <li>• How are utility bills, society charges, and property tax handled?</li>
                            <li>• Who coordinates with the association/society on my behalf?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <FileText className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Reporting & Disputes</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• How will I be updated on income, expenses, and property status?</li>
                            <li>• How are legal issues or tenant disputes handled?</li>
                            <li>• What is the process if the tenant defaults on rent or overstays?</li>
                            <li>• How is the rent reviewed against market rates periodically?</li>
                            <li>• Can you assist with minor renovations or upgrades between tenants?</li>
                            <li>• What are your management fees and what services are included?</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Step 5 - Investment Advisory Services */}
                  <AccordionItem value="investment-advisory" className="border border-neutral-200 bg-white rounded-2xl overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Investment Advisory Services</h3>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <MapPin className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Location & Market Selection</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Which locations are best for property investment right now?</li>
                            <li>• Which micro‑markets or neighborhoods are expected to appreciate more?</li>
                            <li>• How do infrastructure plans (metro, roads, IT parks) impact where I invest?</li>
                            <li>• Is it safer to invest in Tier 1, Tier 2, or emerging cities?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <Building2 className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Type & Strategy</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Should I invest in residential, commercial, or plots?</li>
                            <li>• Is it better to invest in under‑construction or ready‑to‑move properties?</li>
                            <li>• What budget bracket gives the best returns in today's market?</li>
                            <li>• Should I focus on rental yield or capital appreciation?</li>
                          </ul>
                        </div>
                        <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                              <DollarSign className="w-4 h-4 text-[#d6a642]" />
                            </div>
                            <div className="flex-1">
                              <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Portfolio & Risk</div>
                              <AnimatedSubheaderLine />
                            </div>
                          </div>
                          <ul className="space-y-2 text-sm text-neutral-700 leading-relaxed">
                            <li>• Should I diversify across cities/projects or focus on one area?</li>
                            <li>• How does my risk profile and time horizon influence the right location?</li>
                          </ul>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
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
                  <div className="h-16 mb-6 flex items-center justify-center relative w-full">
                    <Image
                      src="/oneplaceoneview (1).png"
                      alt="OnePlaceOneView"
                      fill
                      className="object-contain transition-transform group-hover:scale-105"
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
                  <div className="h-16 mb-6 flex items-center justify-center relative w-full">
                    <Image
                      src="/pelistings.png"
                      alt="PEListing"
                      fill
                      className="object-contain transition-transform group-hover:scale-105"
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
        <section className="relative w-full py-12 overflow-hidden bg-white border-t border-neutral-200">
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
                    Questions about property consultation, valuation, portfolio strategy, and investment guidance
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
                        question: "What is property consultation and why do I need it?",

                        answer: "Property consultation provides expert guidance on property investment, assessment, market analysis, and strategic planning. It helps you make confident, informed decisions by translating comprehensive market insights into personalized recommendations aligned with your financial goals, timeline, and risk appetite.",
                      },
                      {
                        question: "What services are included in property consultation?",
                        answer: "Our consultation services include investment analysis, market research, property valuation and analysis, portfolio strategy, transaction support, and regulatory advisory. We provide comprehensive market insights covering local trends, comparable sales, rental yields, and risk factors.",
                      },
                      {
                        question: "How do you determine property value?",
                        answer: "We conduct precise property valuation using comparable analysis, market trends, location advantages, property condition, and future growth potential. Our valuation considers guidance values, recent sales data, and comprehensive market research to provide accurate pricing and negotiation leverage.",
                      },
                      {
                        question: "Can you help with portfolio strategy?",
                        answer: "Yes, we provide comprehensive portfolio strategy and asset allocation advice to optimize your real estate holdings. We analyze your current portfolio, identify opportunities for diversification, and recommend strategies to maximize returns while managing risk.",
                      },
                      {
                        question: "What outcomes can I expect from property consultation?",
                        answer: "You can expect clear, data-driven insights for smarter decisions, tailored strategies matching your objectives, reduced investment risk with improved returns, and faster, smoother transaction outcomes. We act as your trusted advisor for all property-related decisions.",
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
              Need expert property advice?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Contact us today to schedule a consultation and get the insights you need to move forward with confidence.
            </p>
            <Link
              href="/reach-us"
              className="inline-block border border-[#D89E28] text-[#D89E28] px-10 py-4 text-xs font-light uppercase tracking-[0.1em] hover:bg-[#D89E28] hover:text-white transition-all duration-300"
            >
              Book a Consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
