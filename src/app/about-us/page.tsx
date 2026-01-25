import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  Users,
  ShieldCheck,
  Clock,
  HeartHandshake,
  BrainCircuit,
  Award,
  Quote,
  ArrowUpRight,
  Star,
  CheckCircle2,
  ExternalLink,
} from "lucide-react"

export const metadata: Metadata = {
  title: "About Us | PE Realtors",
  description: "Redefining real estate with trust, expertise, and a customer-first approach. Learn about our journey and values.",
  alternates: {
    canonical: "/about-us",
  },
}

async function getGoogleRatingData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const response = await fetch(`${baseUrl}/api/google-rating`, {
      next: { revalidate: 604800 }, // Cache for 1 week
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching Google rating:', error)
  }
  return { rating: 4.8, reviewCount: 195 }
}

export default async function AboutUsPage() {
  const googleRatingData = await getGoogleRatingData()
  
  return (
    <div className="min-h-screen relative overflow-hidden bg-white text-[#2d2d2d]">
      <Header />

      <main>
        {/* Hero Section - Dark Theme */}
        <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#2d2d2d] text-white">
          {/* Animated Background Blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
              style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', right: '10%', animationDuration: '8s' }} />
            <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
              style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', left: '10%', animationDuration: '10s', animationDelay: '2s' }} />
          </div>

          <div className="relative max-w-7xl mx-auto z-10">
            <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-0">
              <div className="text-center lg:text-left w-full md:w-auto">
                <div className="mb-6 flex justify-center md:justify-start">
                  <span className='inline-flex items-center rounded-md border border-white/20 px-2 py-0.5 text-xs font-light uppercase tracking-wider text-white/80 backdrop-blur-sm'>
                    Our Story
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.1] text-white">
                  Unlock what's possible to <br />
                  <span className="text-[#D89E28]">elevate realty service experience</span>
                </h1>
              </div>

              <div className="max-w-md border-l-0 md:border-l-2 border-[#D89E28] pl-0 md:pl-6 py-2 text-center lg:text-left">
                <p className="text-lg text-white/70 leading-relaxed font-light">
                  Founded in 2010, our journey started modestly but with unwavering focus. By consistently exploring new possibilities and strengthening our foundation, we cultivated a brand that earned trust and credibility. Today, PE-Realtors has evolved into a professionally managed entity under <strong className="font-semibold">PETechtreai India Private Limited</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars / Values - Services Style */}
        <section className="py-16 bg-neutral-50 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background Blobs */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute w-96 h-96 rounded-full opacity-5 blur-3xl animate-pulse"
              style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', bottom: '10%', left: '10%', animationDuration: '12s' }} />
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider mb-4' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
                  Our DNA
                </span>
                <h2 className="text-4xl md:text-5xl font-light text-[#2d2d2d] mb-6">Built on <br />Values</h2>
                <p className="text-neutral-500 font-light leading-relaxed">
                  Honesty is rare, but it's our standard. We are transparent in every deal, ensuring you never face hidden surprises.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <ValueItem
                  title="Integrity First"
                  desc="We encourage our team to build and nurture relationships with everyone without taking anything for granted."
                />
                <ValueItem
                  title="Consulting Mindset"
                  desc="We don't just sell; we consult. We analyze your needs and offer solutions that truly benefit you in the long run."
                />
                <ValueItem
                  title="Customer Centric"
                  desc="You are at the center of everything. We tailor our services to your unique requirements, ensuring 100% satisfaction."
                />
                <ValueItem
                  title="Passion & Execution"
                  desc="Challenging the status quo. We are encouraging curiosity and the pursuit of the seemingly impossible."
                />
              </div>
            </div>
          </div>
        </section>

        {/* The PE-Realtors Difference (Bento Grid) - Services Style */}
        <section className="py-16 bg-white px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider mb-4' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
                  Client Voices
                </span>
                <h2 className="text-4xl md:text-6xl font-light text-[#2d2d2d]">Why They Trust Us</h2>
              </div>
              <div className="max-w-md">
                <p className="text-neutral-500 font-light leading-relaxed">
                  Our reputation is built on the success stories of our clients. Here's why they choose PE Realtors again and again.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(350px,auto)]">
              {/* Card 1: Professionalism (Large) */}
              <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-white p-6 md:p-10 border border-neutral-200 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4 md:mb-6">
                      <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 group-hover:text-[#D89E28] transition-colors">Integrity</span>
                      <div className="p-2 rounded-full border border-neutral-200 text-neutral-400 group-hover:border-[#D89E28] group-hover:text-[#D89E28] transition-colors duration-300 bg-white/80 backdrop-blur">
                        <Users className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-medium text-[#2d2d2d] mb-3 md:mb-4 group-hover:text-[#D89E28] transition-colors">Unmatched Professionalism</h3>
                    <p className="text-neutral-600 leading-relaxed text-base md:text-lg font-light max-w-full md:max-w-lg">
                      "Professionalism rarely found in the industry." Our team is celebrated for being punctual, systematic, and dedicated. We guide you with absolute integrity, ensuring every interaction is transparent and respectful.
                    </p>
                  </div>
                  <div className="border-t border-neutral-100 pt-4 md:pt-6 mt-4 md:mt-6">
                    <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-[#D89E28] font-medium">
                      <Quote className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                      <span className="break-words">"Highly knowledgeable about every aspect" — Vinoth T.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Stress-Free (Small) - Dark Card */}
              <div className="md:col-span-1 group relative overflow-hidden rounded-3xl bg-[#2d2d2d] p-8 border border-neutral-800 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 text-white">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#D89E28] mb-8">
                      <HeartHandshake className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-medium mb-4">Stress-Free</h3>
                    <p className="text-white/70 leading-relaxed text-sm font-light">
                      We handle the chaos. From documentation to negotiation, we ensure a smooth ride so you can focus on what matters.
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/10 text-xs text-white/50 italic">
                    "Least amount of stress" — Ramachandra K.
                  </div>
                </div>
              </div>

              {/* Card 3: Speed (Small) */}
              <div className="md:col-span-1 group relative overflow-hidden rounded-3xl bg-white p-8 border border-neutral-200 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-[#D89E28]/10 rounded-2xl flex items-center justify-center text-[#D89E28] mb-8">
                      <Clock className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-medium text-[#2d2d2d] mb-4">Speed & Efficiency</h3>
                    <p className="text-neutral-600 leading-relaxed text-sm font-light">
                      Time is precious. We leverage our network to find the right tenants and buyers in record time, often closing deals in just days.
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-neutral-100 text-xs text-neutral-500 italic">
                    "Just a couple of days" — Tulasydas
                  </div>
                </div>
              </div>

              {/* Card 4: Knowledge (Large) */}
              <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-white p-6 md:p-10 border border-neutral-200 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4 md:mb-6">
                      <span className="text-xs font-medium uppercase tracking-widest text-neutral-400 group-hover:text-[#D89E28] transition-colors">Expertise</span>
                      <div className="p-2 rounded-full border border-neutral-200 text-neutral-400 group-hover:border-[#D89E28] group-hover:text-[#D89E28] transition-colors duration-300 bg-white/80 backdrop-blur">
                        <BrainCircuit className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-medium text-[#2d2d2d] mb-3 md:mb-4 group-hover:text-[#D89E28] transition-colors">Deep Market Expertise</h3>
                    <p className="text-neutral-600 leading-relaxed text-base md:text-lg font-light max-w-full md:max-w-lg">
                      We understand the "pulse of the customer" and the local market intricacies. Our advice is data-backed, honest, and tailored to your financial goals, protecting you from poor investments.
                    </p>
                  </div>
                  <div className="border-t border-neutral-100 pt-4 md:pt-6 mt-4 md:mt-6">
                    <div className="flex items-center gap-2 md:gap-3 text-xs md:text-sm text-[#D89E28] font-medium">
                      <Quote className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                      <span className="break-words">"Deep and thorough knowledge" — Ramachandra K.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 5: End-to-End Support (Small) - Dark Card (mirrors Stress-Free) */}
              <div className="md:col-span-1 group relative overflow-hidden rounded-3xl bg-[#2d2d2d] p-8 border border-neutral-800 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 text-white">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#D89E28] mb-8">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-medium mb-4">End-to-End Support</h3>
                    <p className="text-white/70 leading-relaxed text-sm font-light">
                      From the first consultation to the final handshake, we are with you. We manage the details so you don't have to.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 6: Google Reviews (Large - Clickable) */}
              <a
                href="https://www.google.com/search?q=perealtors&rlz=1C1ONGR_enIN1155IN1155&oq=perealtors+&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIICAEQABgNGB4yCAgCEAAYDRgeMgYIAxBFGDwyBggEEEUYPDIGCAUQRRg8MgYIBhBFGDwyBggHEEUYQdIBCDI2OTVqMWo3qAIAsAIA&sourceid=chrome&ie=UTF-8"
                target="_blank"
                rel="noopener noreferrer"
                className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-white p-8 md:p-12 border border-neutral-200 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 cursor-pointer min-h-[400px] md:min-h-[350px]"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#D89E28]/5 opacity-50" />

                <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-2 md:gap-2 mb-4">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-6 h-6 fill-[#FBBC05] text-[#FBBC05]" />
                        ))}
                      </div>
                      <span className="text-neutral-400 text-sm font-medium md:ml-2">{googleRatingData.rating} / 5.0 ({googleRatingData.reviewCount}+ Reviews)</span>
                    </div>
                    <h3 className="text-3xl font-medium text-[#2d2d2d] mb-2 group-hover:text-[#D89E28] transition-colors">
                      Rated {googleRatingData.rating} Stars on Google
                    </h3>
                    <p className="text-neutral-600 leading-relaxed font-light">
                      Don't just take our word for it. Join hundreds of satisfied clients who have found their dream properties with us.
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-[#D89E28] hover:bg-[#C28E23] text-white shadow-lg group-hover:scale-110 transition-all duration-300">
                    <ExternalLink className="w-8 h-8" />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#2d2d2d] text-white text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-light mb-6">Join the Family</h2>
            <p className="text-white/60 mb-8 text-lg font-light">
              Experience the PE-Realtors difference today.
            </p>
            <Link href="/reach-us" className="inline-block bg-[#D89E28] hover:bg-[#C28E23] text-white px-12 py-4 text-sm font-light uppercase tracking-[0.2em] transition-all duration-300 rounded-full shadow-lg">
              Start Your Journey
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

function ValueItem({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="group bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
      <h3 className="text-xl font-medium text-[#2d2d2d] mb-4 group-hover:text-[#D89E28] transition-colors">{title}</h3>
      <p className="text-neutral-500 leading-relaxed font-light">
        {desc}
      </p>
    </div>
  )
}
