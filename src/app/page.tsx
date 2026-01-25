"use client"

import { Header } from "@/components/header"
import { HeroImageGrid } from "@/components/hero-image-grid"
import { LogoCloud } from "@/components/logo-cloud"
import { OnePlaceOneViewSection } from "@/components/oneplaceoneview-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { BlogSectionWrapper } from "@/components/blog-section-wrapper"
import { Footer } from "@/components/footer"
import { useState, useEffect, useRef } from "react"
import { getGoogleRating, formatReviewCount, type GoogleRating } from "@/lib/google-rating"

function useCounterAnimation(end: number, duration: number = 2000, decimals: number = 0) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number | null = null
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      setCount(easeOutQuart * end)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return { count: decimals > 0 ? count.toFixed(decimals) : Math.floor(count), ref }
}

export default function Home() {
  const roles = ["Partner", "Consultant", "Advisor", "Estate Agent"]
  const [currentRole, setCurrentRole] = useState(0)
  const [googleRatingData, setGoogleRatingData] = useState<GoogleRating>({
    rating: 4.8,
    reviewCount: 195,
  })

  // Fetch Google rating on mount
  useEffect(() => {
    getGoogleRating().then((data) => {
      setGoogleRatingData(data)
    })
  }, [])

  // Counter animations
  const happyCustomers = useCounterAnimation(1500, 2000)
  const certifiedProperties = useCounterAnimation(100, 2000)
  const yearsExperience = useCounterAnimation(15, 2000)
  const googleRating = useCounterAnimation(googleRatingData.rating, 2000, 1)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 2000)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ========== HERO SECTION CONTROLS ==========
  // Adjust these values to control the layout
  const heroControls = {
    // Header text positioning
    headerTop: {
      mobile: "top-15",      // Mobile: distance from top
      tablet: "md:top-25",   // Tablet/Desktop: distance from top
    },
    headerPadding: {
      mobile: "p-4",         // Mobile padding
      tablet: "md:p-6",      // Tablet/Desktop padding
    },

    // Header text background (for readability over sphere)
    headerBg: {
      mobile: "bg-transparent",           // Mobile: transparent
      tablet: "md:bg-transparent",     // Tablet/Desktop: transparent
      blur: "backdrop-blur-none md:backdrop-blur-none",
      rounded: "rounded-none md:rounded-none",
      padding: "py-4 md:py-0",
    },

    // Header text sizes
    headerTextSize: {
      h1: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl",
      h2: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl",
      h3: "text-2xl sm:text-3xl md:text-4xl lg:text-5xl",
    },

    // Particle Sphere positioning
    sphereTop: {
      mobile: "top-[-10%]",       // Mobile: % from top (adjust this!)
      small: "sm:top-[20%]",      // Small screens (640px+)
      tabletVertical: "sm:portrait:top-[15%]", // Tablet vertical/portrait mode
      tablet: "md:top-[10%]",     // Tablet/Desktop (768px+)
    },

    // CTA Section positioning
    ctaPosition: {
      mobile: "bottom-8",     // Mobile: distance from bottom
      tablet: "md:top-[85%]", // Tablet/Desktop: % from top
    },

    // CTA text background
    ctaBg: {
      mobile: "bg-white/80",
      tablet: "md:bg-transparent",
      blur: "backdrop-blur-sm md:backdrop-blur-none",
      rounded: "rounded-2xl md:rounded-none",
      padding: "py-4 md:py-0",
    },

    // CTA text sizes
    ctaTextSize: "text-3xl md:text-4xl lg:text-4xl",
    ctaButtonSize: "text-base md:text-lg",
    ctaButtonPadding: "px-6 md:px-8 py-3 md:py-4",
  }

  return (
    <div className="w-full" style={{ backgroundColor: '#2d2d2d' }}>
      <Header />

      {/* Hero Section with Particle Sphere */}
      <section className="relative md:min-h-screen md:flex md:items-center md:justify-center w-full pb-8 md:pb-16 overflow-hidden bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E]">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
          <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
          <div className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '50%', right: '20%', animationDuration: '12s', animationDelay: '4s' }} />
        </div>
        {/* Header Text */}
        <div className={`relative z-10 w-full pt-24 md:pt-32 ${heroControls.headerPadding.mobile} ${heroControls.headerPadding.tablet}`}>
          <div className={`max-w-[1100px] mx-auto text-center px-4 md:px-6`}>
            <div className="font-instrument-serif leading-none space-y-2 sm:space-y-2 md:space-y-3">
              <p className="text-xs md:text-sm font-light tracking-[0.2em] uppercase mb-3 md:mb-4 text-white/60 no-underline">
                Unified Realty Services – Platform as a Service
              </p>
              <h1 className={`${heroControls.headerTextSize.h1} tracking-tight font-light m-0`} style={{ color: 'white' }}>
                Your Trusted
              </h1>
              <h2 className={`${heroControls.headerTextSize.h2} tracking-tight font-light m-0`} style={{ color: '#D89E28' }}>
                <span className="inline-block transition-all duration-500 ease-in-out">
                  {roles[currentRole]}
                </span>
              </h2>
              <h3 className={`${heroControls.headerTextSize.h3} tracking-tight font-light m-0`} style={{ color: 'white' }}>
                <span className="whitespace-nowrap">for realty services</span> <span className="whitespace-nowrap">- buy, sell, rent.</span>
              </h3>
            </div>

            <div className="mt-6 md:mt-8 text-center">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl tracking-tight font-light leading-relaxed max-w-2xl mx-auto px-4" style={{ color: '#D8D8D8' }}>
                Experience an integrated, AI-driven ecosystem that delivers faster, personalized, and seamless service.
              </p>
            </div>

            <HeroImageGrid />

            {/* CTA Section */}
            <div className="mt-6 md:mt-12 text-center">
              <div className="max-w-[1100px] mx-auto px-4 md:px-6">
                <div className="leading-tight">
                  <h2 className="text-sm md:text-lg lg:text-xl tracking-tight font-light leading-relaxed mb-2 md:mb-8 max-w-2xl mx-auto" style={{ color: '#D8D8D8' }}>
                    Accelerate your property related decisions
                    <br className="hidden md:block" />
                    <span className="md:inline"> </span>for better deals & experience!
                  </h2>
                  <a href="/reach-us">
                    <button className="text-white px-6 md:px-8 py-3 md:py-4 rounded-full text-base md:text-lg font-light transition-colors shadow-lg" style={{ backgroundColor: '#D89E28' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C28E23'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D89E28'}>
                      Reach us!
                    </button>
                  </a>
                </div>
              </div>
            </div>

            {/* Stats Counter Card */}
            <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mt-8 md:mt-12 max-w-4xl mx-auto">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                {/* Happy Customers */}
                <div className="text-center" ref={happyCustomers.ref}>
                  <div className="text-2xl md:text-3xl lg:text-4xl font-light mb-1" style={{ color: "#D89E28" }}>
                    {happyCustomers.count}+
                  </div>
                  <div className="text-xs font-light uppercase tracking-wide" style={{ color: '#44444E' }}>
                    Happy Customers
                  </div>
                </div>

                {/* Certified Properties */}
                <div className="text-center" ref={certifiedProperties.ref}>
                  <div className="text-2xl md:text-3xl lg:text-4xl font-light mb-1" style={{ color: "#D89E28" }}>
                    {certifiedProperties.count}+
                  </div>
                  <div className="text-xs font-light uppercase tracking-wide" style={{ color: '#44444E' }}>
                    Certified Properties
                  </div>
                </div>

                {/* Years Experience */}
                <div className="text-center" ref={yearsExperience.ref}>
                  <div className="text-2xl md:text-3xl lg:text-4xl font-light mb-1" style={{ color: "#D89E28" }}>
                    {yearsExperience.count}+
                  </div>
                  <div className="text-xs font-light uppercase tracking-wide" style={{ color: '#44444E' }}>
                    Years Experience
                  </div>
                </div>

                {/* Google Rating */}
                <div className="text-center" ref={googleRating.ref}>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <div className="text-2xl md:text-3xl lg:text-4xl font-light" style={{ color: "#D89E28" }}>
                      {googleRating.count}
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 md:w-4 md:h-4 ${i < 4 ? "text-yellow-400" : i === 4 ? "text-yellow-400" : "text-gray-300"}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          {i === 4 ? (
                            <defs>
                              <linearGradient id="half-star-rating">
                                <stop offset="80%" stopColor="currentColor" className="text-yellow-400" />
                                <stop offset="80%" stopColor="currentColor" className="text-gray-300" />
                              </linearGradient>
                            </defs>
                          ) : null}
                          <path
                            fill={i === 4 ? "url(#half-star-rating)" : "currentColor"}
                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                          />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="text-xs font-light uppercase tracking-wide" style={{ color: '#44444E' }}>
                    Google Rating
                  </div>
                  <div className="text-xs mt-1" style={{ color: '#44444E', opacity: 0.7, fontSize: '0.7rem' }}>
                    {formatReviewCount(googleRatingData.reviewCount)} reviews
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      </section>

      {/* One Place One View Section */}
      <OnePlaceOneViewSection />

      {/* Why Choose Us Section */}
      <WhyChooseUsSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Logo Cloud */}
      <LogoCloud />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Blog Section */}
      <BlogSectionWrapper />

      {/* Footer */}
      <Footer />
    </div>
  )
}
