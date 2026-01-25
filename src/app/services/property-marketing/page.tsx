import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { AnimatedVerticalLine } from "@/components/animated-vertical-line"
import { EnrollmentProcessFlow } from "@/components/enrollment-process-flow"
import { MarketingHeroAnimation } from "@/components/marketing-hero-animation"
import { ServiceCard } from "@/components/service-card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Bot, Layers, Award, ClipboardCheck, FileText, TrendingUp, Users, Target, Lightbulb, Camera, Image, Megaphone, Printer, Trophy, BarChart3, UserCog, Clock, Handshake, CheckCircle } from "lucide-react"
import { AnimatedSubheaderLine } from "@/components/animated-subheader-line"

export const metadata: Metadata = {
  title: "Property Marketing Services | PE Realtors Bengaluru & Karnataka",
  description:
    "We market properties to attract qualified buyers and tenants, developing and executing tailored marketing strategies on your behalf. We cover all property types across primary and secondary markets.",
  keywords: [
    "property marketing Bengaluru",
    "property marketing Karnataka",
    "real estate marketing",
    "property advertising",
    "property listing services",
  ],
  openGraph: {
    title: "Property Marketing Services | PE Realtors Bengaluru",
    description:
      "We market properties to attract qualified buyers and tenants, developing and executing tailored marketing strategies on your behalf.",
    url: "https://www.perealtors.com/services/property-marketing",
    type: "website",
  },
  alternates: {
    canonical: "/services/property-marketing",
  },
}

export default function PropertyMarketingPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Property Marketing Services",
    serviceType: "Property Marketing",
    description:
      "Integrated property marketing across digital, social, and offline channels with photography, video, and lead management.",
    url: "https://www.perealtors.com/services/property-marketing",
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
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">Property-Focused Marketing</span>
                </div>
                <span className="text-xs sm:text-sm text-white/70">
                  Tailored . Multi-Channel
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance">
                <span className="text-white">Attract Qualified Buyers and Tenants </span>
                <span className="text-[#d6a642]">with Tailored Property-Focused Marketing</span>
              </h1>
              <p className="text-base sm:text-lg text-white/70 leading-normal max-w-2xl">
                At PE-Realtors, we craft tailored marketing strategies designed to attract qualified buyers and tenants to your properties. Our comprehensive approach spans all property types across both primary and secondary markets, ensuring maximum visibility and faster, more efficient transactions.
              </p>
              <div className="overflow-hidden w-full">
                <div className="flex gap-2 sm:gap-3 animate-scroll-left-to-right whitespace-nowrap w-max">
                  {["Digital Advertising", "Social Media Campaigns", "Virtual Tours", "Lead Management", "Multi-Channel Marketing", "Professional Photography"].map((item, index) => (
                    <Badge
                      key={`${item}-${index}`}
                      className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5"
                    >
                      {item}
                    </Badge>
                  ))}
                  {/* Duplicate for seamless loop */}
                  {["Digital Advertising", "Social Media Campaigns", "Virtual Tours", "Lead Management", "Multi-Channel Marketing", "Professional Photography"].map((item, index) => (
                    <Badge
                      key={`${item}-dup-${index}`}
                      className="bg-[#d6a642]/10 text-[#f6e7c0] font-light flex-shrink-0 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5"
                    >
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
              <div className="w-full max-w-[340px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px]">
                <MarketingHeroAnimation />
              </div>
            </div>
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">The marketing advantage</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">
                Why Opt for Focused Marketing Service?
              </h2>
              <p className="text-sm sm:text-base text-[#2d2d2d]/70 italic mt-3">
                Focused marketing helps your property stand out among similar listings.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {[
                {
                  id: "01",
                  title: "Faster",
                  subtitle: "Sale or Rental Cycle",
                  body: (
                    <>
                      By strategically positioning your property and executing targeted marketing campaigns, we optimize lead quality and engagement. This streamlined approach accelerates negotiation and drives quicker transaction closure.
                    </>
                  )
                },
                {
                  id: "02",
                  title: "Reduced Effort for",
                  subtitle: "Owners",
                  body: (
                    <>
                      Every marketing task—including creation, execution, and performance monitoring—is managed smoothly and efficiently, ensuring all activities are handled end-to-end.
                    </>
                  )
                },
                {
                  id: "03",
                  title: "Attracts Qualified",
                  subtitle: "Buyers/Tenants",
                  body: (
                    <>
                      We reach the most suitable buyers or tenants, eliminating time spent on irrelevant prospects. All tasks are managed end-to-end on your behalf.
                    </>
                  )
                },
                {
                  id: "04",
                  title: "Performance Tracking",
                  subtitle: "& Insights",
                  body: (
                    <>
                      Stay informed with comprehensive analytics, performance metrics, and up-to-date marketing status reports, ensuring clear visibility and transparent communication at every stage.
                    </>
                  )
                },
              ].map((item, index) => (
                <ServiceCard
                  key={item.title}
                  id={item.id}
                  title={item.title}
                  subtitle={item.subtitle}
                  body={item.body}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* PMS Flow */}
        <section className="hidden pt-8 pb-8 sm:pt-12 sm:pb-12 md:py-16 px-4 sm:px-6 lg:px-10 bg-white border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6 sm:mb-8 md:mb-10">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">PMS Flow</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">Process for Enrolling your property</h2>
            </div>
            <div className="w-full">
              <EnrollmentProcessFlow />
            </div>
          </div>
        </section>

        {/* Things we do */}
        <section className="py-16 px-4 sm:px-6 lg:px-10 bg-neutral-50 border-t border-neutral-200">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <span className="text-xs uppercase tracking-[0.1em] text-[#d6a642]">Things we do</span>
              <h2 className="text-2xl sm:text-3xl font-light mt-2 text-[#2d2d2d]">Our comprehensive marketing process.</h2>
            </div>

            <div className="relative">
              {/* Vertical line */}
              <AnimatedVerticalLine />

              <div className="pl-8 md:pl-12 space-y-10">
                {/* Step 1 - Pre Marketing Process */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 1 - Pre Marketing Process</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <ClipboardCheck className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Property Physical Checks and assessment</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Professional site inspection to evaluate suitability and note pros and cons</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Verify documents and conduct due diligence checks</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Ensure legal compliance, mitigate risk, and enable a smooth process from contract to closing and beyond</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <TrendingUp className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Market Assessment and Data Analysis</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Market data assessment, Customer segment, upcoming growth plans and Market behaviours</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Customer Interaction and setting the expectation</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Conduct meaningful conversation with the property owner and set the expectations</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Target className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Marketing Service Agreement</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Service Engagement commitment and contract formalities with PE-Realtors</p>
                    </div>
                  </div>
                </div>

                {/* Step 2 - Build Marketing Strategy */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 2 - Build Marketing Strategy</h3>
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Lightbulb className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Define Marketing Strategy to Sell / Rent</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Based on the property type, pricing, targeted segment, define the suitable marketing strategy</p>
                    </div>
                  </div>
                </div>

                {/* Step 3 - Prepare Property Presentation */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 3 - Prepare Property Presentation</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                      <p className="text-sm text-neutral-700 leading-relaxed">Including virtual tours and drone imagery to showcase your property in the best light as needed</p>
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
                      <p className="text-sm text-neutral-700 leading-relaxed">Prepare for Marketing contents to reach the targeted audience</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Printer className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Signage, banners, and printed collateral</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Professional on-site signage and printed marketing materials to attract local buyers and passersby as needed</p>
                    </div>
                  </div>
                </div>

                {/* Step 4 - Execute marketing activities */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 4 - Execute marketing activities</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Megaphone className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Define Marketing types list target audience</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Decide on the type of marketing social media, email, sms, digital marketing</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <BarChart3 className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Targeted digital advertising and social media campaigns</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Strategic digital marketing campaigns across multiple channels to reach your target audience effectively.</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Trophy className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Be the front liner for the enquiries</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Take the calls being the frontline and interact with them on the conversion</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <UserCog className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">CRM - Driven Lead Nurturing</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Track the prospects and their interactions on CRM. Nurture the prospective leads</p>
                    </div>
                    <div className="group rounded-2xl border border-neutral-200 bg-white p-4">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-[#d6a642]/10 flex items-center justify-center flex-shrink-0">
                          <Clock className="w-4 h-4 text-[#d6a642]" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm uppercase tracking-[0.08em] text-[#d6a642]">Schedule and facilitate property visits and Briefing</div>
                          <AnimatedSubheaderLine />
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700 leading-relaxed">Based on the customer availability schedule the visit and brief</p>
                    </div>
                  </div>
                </div>

                {/* Step 5 - Drive Negotiation */}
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
                      <p className="text-sm text-neutral-700 leading-relaxed">Liaising with both buyer and seller to facilitate a smooth negotiation process.</p>
                    </div>
                  </div>
                </div>

                {/* Step 6 - Play Consultant, and Co-ordinator Role */}
                <div className="space-y-6">
                  <h3 className="text-xl sm:text-2xl font-light text-[#2d2d2d]">Step 6 - Play Consultant, and Co-ordinator Role</h3>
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
                      <p className="text-sm text-neutral-700 leading-relaxed">We act as your consultant, facilitator, and coordinator— ensuring every step of the process is handled smoothly.</p>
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
                    Questions about property marketing, lead management, timelines, and marketing strategies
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
                        question: "How you can help for old properties marketing?",
                        answer: "We specialize in marketing all property types, including older properties. Our tailored marketing strategies include professional photography and staging to highlight unique features, targeted marketing to attract buyers interested in renovation or investment opportunities, and comprehensive market positioning to maximize visibility and value.",
                      },
                      {
                        question: "What type of properties do you market?",
                        answer: "We market all property types including residential (apartments, houses, villas), commercial (offices, retail spaces, warehouses), industrial properties, and agricultural land. Our marketing strategies are customized for each property type across both primary and secondary markets.",
                      },
                      {
                        question: "How you manage the leads?",
                        answer: "We provide comprehensive lead management through our CRM-driven system. This includes lead tracking and qualification, automated email campaigns and follow-up, systematic lead nurturing, direct inquiry handling, and regular reporting on lead quality and conversion metrics.",
                      },
                      {
                        question: "What's the expected timeline to sell or Rent the property?",
                        answer: "The timeline varies based on property type, location, pricing, and market conditions. Typically, well-marketed properties see increased interest within 2-4 weeks, with transactions closing within 1-3 months for residential properties. Commercial properties may take 3-6 months. We provide regular updates and adjust strategies to accelerate the process.",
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
              Ready to market your property?
            </h2>
            <p className="text-lg text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
              Contact us to discuss a tailored marketing strategy that attracts qualified buyers and tenants, reduces time on market, and maximizes your property's value.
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
