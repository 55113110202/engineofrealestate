import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Ferrywheel } from "@/components/ferrywheel"
import { AnimatedVerticalLine } from "@/components/animated-vertical-line"
import { ServiceCard } from "@/components/service-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bot, Layers, Award, Users, Eye, FileText, RefreshCw, Wrench, Paintbrush, Building2, ShieldCheck } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "Professional Property Management Services | PE Realtors Bengaluru & Karnataka",
  description:
    "PE Realtors delivers comprehensive property management services across Bengaluru and Karnataka, covering tenant sourcing, rent collection, maintenance, and compliance.",
  keywords: [
    "property management Bengaluru",
    "property management Karnataka",
    "tenant screening",
    "rent collection",
    "commercial property management",
  ],
  openGraph: {
    title: "Property Management Services | PE Realtors Bengaluru",
    description:
      "Comprehensive property management to protect your investment and maximize income. Serving Bengaluru and Karnataka with professional oversight.",
    url: "https://www.perealtors.com/services/property-management",
    type: "website",
  },
  alternates: {
    canonical: "/services/property-management",
  },
}

export default function PropertyManagementPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Property Management Services",
    serviceType: "Property Management",
    description:
      "PE Realtors delivers comprehensive property management services across Bengaluru and Karnataka, covering tenant sourcing, rent collection, maintenance, and compliance.",
    url: "https://www.perealtors.com/services/property-management",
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
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">Property Management Service</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Comprehensive . Transparent
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Your property's guardian </span>
                <span className="text-[#d6a642]">- protecting, managing, and maintaining it </span>
                <span className="text-white">on your behalf.</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                Expert guidance for well-informed real estate decisions. We analyze your needs, financial goals, preferred locations, and long-term plans to provide accurate, strategic advice. We assess market trends, pricing, legal factors, and potential risks to help you choose the right property
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["Digital Advertising", "Social Media Campaigns", "Virtual Tours", "Lead Management", "Multi-Channel Marketing", "Professional Photography"].map((item, index) => (
                    <Badge key={`${item}-${index}`} className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["Digital Advertising", "Social Media Campaigns", "Virtual Tours", "Lead Management", "Multi-Channel Marketing", "Professional Photography"].map((item, index) => (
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
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-white">
          <div className="max-w-6xl mx-auto">
            {/* Illustration */}
            <div className="flex justify-center mb-10">
              <div className="w-full max-w-[600px] h-[400px] flex items-center justify-center">
                <div className="w-full h-full">
                  <Ferrywheel />
                </div>
              </div>
            </div>
            <div className="mb-10">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Key Benefits</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for Property Management service ?
              </h2>
              <p className="text-sm sm:text-base text-[#2d2d2d]/70 italic mt-3">
                Your Property, Protected. Managed. Trusted
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  id: "01",
                  title: "Complete Peace of Mind",
                  body: (
                    <>
                      Your property is professionally monitored, maintained, and protected—ideal for owners living away or overseas.
                    </>
                  )
                },
                {
                  id: "02",
                  title: "Improved Property Upkeep",
                  body: (
                    <>
                      Regular inspections, timely repairs, and preventive maintenance keep your property in excellent condition.
                    </>
                  )
                },
                {
                  id: "03",
                  title: "Reliable Tenant Management",
                  body: (
                    <>
                      Tenant screening, onboarding, agreements, rent follow-ups, and dispute resolution handled efficiently.
                    </>
                  )
                },
                {
                  id: "04",
                  title: "Transparent Reporting & Updates",
                  body: (
                    <>
                      You receive clear reports, photos, videos, and updates so you're always informed, no matter where you are.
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
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">Our comprehensive management process.</h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <AnimatedVerticalLine />

              <div className="pl-8 md:pl-12 space-y-10">
                {/* Tenancy Management */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Tenancy Management</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">On-boarding Tenants</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Find and onboard reliable tenants through comprehensive screening, interviews, and verification processes.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Eye className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Visit as guardian</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Periodic property visits to ensure condition, compliance, and address any issues proactively.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <RefreshCw className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Tenant Check-in Check-Out formalities</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Manage all move-in and move-out processes including condition reports and documentation.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Tenancy Contract and Renewals facilitation</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Prepare, execute, and manage lease agreements, renewals, and contract modifications.</p>
                    </div>
                  </div>
                </div>

                {/* Repairs and Maintenance */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Repairs and Maintenance</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Wrench className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Vendor Engagement for property repairs</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Coordinate with trusted vendors and contractors for all property repair needs.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Building2 className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Maintenance</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Routine maintenance and preventive care to preserve property value and condition.</p>
                    </div>
                  </div>
                </div>

                {/* Painting */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Painting</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Paintbrush className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Paint and Cleaning Activities</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Manage painting and cleaning services to keep properties in optimal condition.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Eye className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Facility Supervision</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Supervise facility work and ensure quality standards are maintained.</p>
                    </div>
                  </div>
                </div>

                {/* Meeting property compliance */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Meeting property compliance</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <ShieldCheck className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Get property compliance</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Ensure all properties meet regulatory requirements and compliance standards.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Periodical legal checks</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Conduct regular legal checks and ensure adherence to all applicable laws and regulations.</p>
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
                    Questions about property management, tenant handling, maintenance, and services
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
                        question: "What services are included in property management?",
                        answer: "Our property management services include tenant screening and placement, rent collection, maintenance coordination, property inspections, financial reporting, lease management, and handling tenant relations. We act as your property's guardian, ensuring complete transparency throughout the process.",
                      },
                      {
                        question: "How do you handle maintenance and repairs?",
                        answer: "We coordinate all maintenance and repair work, from routine upkeep to emergency repairs. Our team maintains a network of trusted contractors and vendors, ensuring quality work at competitive prices. We handle everything from painting and cleaning to major repairs, always keeping you informed.",
                      },
                      {
                        question: "What types of properties do you manage?",
                        answer: "We manage both residential and commercial properties across primary and secondary markets. This includes apartments, houses, commercial spaces, and mixed-use properties. Our services are tailored to each property type and asset class.",
                      },
                      {
                        question: "How do you screen tenants?",
                        answer: "We conduct comprehensive tenant screening including credit checks, employment verification, rental history, and background checks. Our thorough process helps ensure reliable tenants who pay on time and take care of your property.",
                      },
                      {
                        question: "What are your engagement options?",
                        answer: "We offer flexible engagement options: Full-Service Management for complete property oversight, Rent-Collection Only for financial services, and Customizable Packages tailored to your specific needs, scope, and budget.",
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
              Ready to safeguard your investment?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Contact us to discuss a tailored property management solution that safeguards your investment and maximizes returns.
            </p>
            <Link
              href="/reach-us"
              className="inline-block border border-[#D89E28] text-[#D89E28] px-10 py-4 text-xs font-light uppercase tracking-[0.1em] hover:bg-[#D89E28] hover:text-white transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
