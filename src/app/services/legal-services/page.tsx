import { Metadata } from "next"
import Link from "next/link"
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
import { Bot, Layers, Award } from "lucide-react"
import { HexagonalHiveAnimation } from "@/components/legal/hexagonal-hive"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "Property Legal Services | PE Realtors Bengaluru & Karnataka",
  description:
    "Expert legal services for real estate in Bengaluru. We handle property verification, documentation, registration, and dispute resolution. Ensure your property transactions are safe and legally sound.",
  alternates: {
    canonical: "/services/legal-services",
  },
  keywords: [
    "property legal services Bengaluru",
    "property legal services Karnataka",
    "real estate legal advice",
    "property conveyancing",
    "property dispute resolution",
  ],
  openGraph: {
    title: "Property Legal Services | PE Realtors Bengaluru",
    description:
      "Comprehensive legal support for property transactions, ownership, development, and dispute resolution.",
    url: "https://www.perealtors.com/services/legal-services",
    type: "website",
  },
}

export default function LegalServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Legal Services for Real Estate",
    serviceType: "Real Estate Legal Services",
    description:
      "Property legal due diligence, title verification, drafting, and compliance for Bengaluru and Karnataka transactions.",
    url: "https://www.perealtors.com/services/legal-services",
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
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">Property Legal Service</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Expert . Protective
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Full-spectrum legal support </span>
                <span className="text-[#d6a642]">for property transactions, </span>
                <span className="text-[#d6a642]">documentation, and compliance.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                Comprehensive legal support for property transactions, ownership, development, and dispute resolution. We provide expert guidance to ensure your real estate matters comply with law, mitigate risk, and proceed smoothly from contract to closing and beyond.
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["Review", "Dispute Resolution", "Legal Advisors", "Legal Consultants", "Advocates", "Document Drafting", "Legal Review", "Disputes"].map((item, index) => (
                    <Badge key={`${item}-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["Review", "Dispute Resolution", "Legal Advisors", "Legal Consultants", "Advocates", "Document Drafting", "Legal Review", "Disputes"].map((item, index) => (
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
                  Get Legal Support
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advantage component */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Illustration */}
            <div className="w-full mb-12 -mt-8">
              <HexagonalHiveAnimation />
            </div>
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Adhere to legal compliance</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for legal service ?
              </h2>
              <p className="text-sm sm:text-base text-[#2d2d2d]/70 italic mt-3">
                One stop solution
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  id: "01",
                  title: "Thorough Title & Document Check",
                  body: (
                    <>
                      Identifies legal risks by reviewing title deeds, encumbrances, agreements, and registration history.
                    </>
                  )
                },
                {
                  id: "02",
                  title: "Compliance With Local Laws & Regulations",
                  body: (
                    <>
                      Ensures your transaction meets all legal requirements, approvals, and zoning norms.
                    </>
                  )
                },
                {
                  id: "03",
                  title: "Legal Support During Transactions",
                  body: (
                    <>
                      Assistance with negotiations, documentation, verification, and legal compliance for smooth closure.
                    </>
                  )
                },
                {
                  id: "04",
                  title: "Secure Agreements & Contracts",
                  body: (
                    <>
                      Ensures your sale agreements, lease deeds, and MoUs are drafted correctly to protect your interests.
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

        {/* Services we provide */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-neutral-50 border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Services we provide</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">Comprehensive legal solutions.</h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <AnimatedVerticalLine />

              <div className="pl-8 md:pl-12 space-y-10">
                {/* Property Document Checks */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Property Document Checks</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Legal Checks", "Legal Opinion"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Drafting Facilitation */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Drafting Facilitation</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Agreements draft", "MOU drafting"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Sub-Registrar Office Services */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Sub-Registrar Office Services</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Property Sale Deed Registry", "Property Partition Deed Registry", "Gift Deed Registry", "Release Deed Registry", "EC - Encumbrance Certificate"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* BBMP/MUDA/BDA/Khatha & Tax Services */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">BBMP/MUDA/BDA/Khatha & Tax Services</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Khatha Creation", "Khatha Transfer", "Khatha Correction", "Tax Issue", "Tax Payments"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Nada Kacheri work */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Nada Kacheri work</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Family Tree"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Facilitate for Notary services */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Facilitate for Notary services</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Getting Notary Attestations"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* For NRIs */}
                <div className="space-y-4">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">For NRIs</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Notary Adjudication"].map((item) => (
                      <Badge key={item} className="border border-neutral-200 bg-white text-neutral-700 text-sm px-4 py-1.5">
                        {item}
                      </Badge>
                    ))}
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
                    Questions about legal services, documentation, due diligence, and property transactions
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
                        question: "What legal services do you provide for property transactions?",
                        answer: "We provide comprehensive legal support including transactional conveyancing (drafting and executing sale/purchase agreements, transfer deeds), title verification and due diligence, lease and tenancy law services, contract negotiation and drafting, regulatory compliance advice, financing documentation, property structuring and tax planning, dispute resolution, and conveyancer coordination.",
                      },
                      {
                        question: "What is document drafting and reviewing?",
                        answer: "Our document drafting and reviewing service includes expert drafting for sale, lease, rent, gift, and partition deeds. We also handle Wills, GPAs (General Power of Attorney), NOCs (No Objection Certificates), and legal notices. We ensure all documents are legally sound and protect your interests.",
                      },
                      {
                        question: "What is due diligence and why is it important?",
                        answer: "Due diligence involves comprehensive title searches, ownership verification, Encumbrance Certificate (EC) checks, and legal risk identification. It's crucial to ensure the property has clear title, no pending disputes, and all documents are in order before completing a transaction. This protects you from future legal complications.",
                      },
                      {
                        question: "Can you help with property disputes?",
                        answer: "Yes, we handle dispute resolution and litigation including negotiations, mediation, arbitration, and court proceedings for boundary disputes, title claims, breach of contract, and landlord-tenant conflicts. Our expert representation safeguards your interests throughout the dispute resolution process.",
                      },
                      {
                        question: "What are Sub-Registrar Office Services?",
                        answer: "We facilitate registry of documents, provide representation at Sub-Registrar offices, handle Encumbrance Certificate (EC) services, assist with certified copy retrieval, and help with Guidance Value/Circle Rate checks. We ensure all registration processes are completed smoothly and on time.",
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
              Need expert legal guidance for your property?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Share your legal needs—transaction support, dispute resolution, or compliance—and we'll provide expert guidance to protect your interests and ensure smooth property matters.
            </p>
            <Link
              href="/reach-us"
              className="inline-block border border-[#D89E28] text-[#D89E28] px-10 py-4 text-xs font-light uppercase tracking-[0.1em] hover:bg-[#D89E28] hover:text-white transition-all duration-300"
            >
              Get Legal Support
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
