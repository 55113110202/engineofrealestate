"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollOpacity, setScrollOpacity] = useState(0)
  const pathname = usePathname()
  const hoverColor = '#D89E28'

  const serviceLinks = [
    { href: "/services/property-marketing", label: "Focused-Property Marketing" },
    { href: "/services/property-consultation", label: "Property Consultation" },
    { href: "/services/legal-services", label: "Legal Services" },
    { href: "/services/property-management", label: "Property Management Service" },
    { href: "/services/property-sourcing", label: "Property Sourcing Services" },
    { href: "/services/nri-services", label: "NRI Services" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 50)

      // Calculate opacity based on scroll position (0 to 1 over 200px scroll)
      const maxScroll = 200
      const opacity = Math.min(scrollY / maxScroll, 1)
      setScrollOpacity(opacity)
    }

    window.addEventListener('scroll', handleScroll)
    // Initial check
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isPeListings = pathname === '/pe-listings'
  const isListProperty = pathname === '/list-property' || pathname === '/associate/list-property'
  const isReachUs = pathname === '/reach-us'
  const isLegalPage = pathname === '/terms-and-conditions' || pathname === '/privacy-policy'
  const effectiveOpacity = (isPeListings || isListProperty || isLegalPage) ? 1 : scrollOpacity

  const headerStyle = {
    backgroundImage: `linear-gradient(to bottom, 
      rgba(45, 45, 45, ${effectiveOpacity}), 
      rgba(58, 58, 58, ${effectiveOpacity}), 
      rgba(71, 71, 71, ${effectiveOpacity}), 
      rgba(84, 84, 84, ${effectiveOpacity}), 
      rgba(97, 97, 97, ${effectiveOpacity}), 
      rgba(110, 110, 110, ${effectiveOpacity}), 
      rgba(123, 123, 123, ${effectiveOpacity}), 
      rgba(136, 136, 136, ${effectiveOpacity})
    )`,
    borderColor: effectiveOpacity > 0.1 ? `rgba(255, 255, 255, ${effectiveOpacity * 0.1})` : 'transparent'
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b transition-all duration-300" style={headerStyle}>
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img
              src="/perealtorslogo.png"
              alt="PE Realtors Logo"
              width={150}
              height={50}
              className="h-12 w-auto"
            />
          </Link>

          {/* Navigation Links - Adjust gap-2 (tablet) lg:gap-6 (desktop) for spacing */}
          <ul className="hidden md:flex items-center gap-2 lg:gap-6 text-sm lg:text-base">
            <li>
              <Link href="/" className="text-gray-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = hoverColor} onMouseLeave={(e) => e.currentTarget.style.color = ''}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="text-gray-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = hoverColor} onMouseLeave={(e) => e.currentTarget.style.color = ''}>
                About Us
              </Link>
            </li>
            <li
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button
                className="text-gray-300 transition-colors flex items-center gap-1"
                onMouseEnter={(e) => e.currentTarget.style.color = hoverColor}
                onMouseLeave={(e) => e.currentTarget.style.color = ''}
              >
                Services
                <svg
                  className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isServicesOpen && (
                <div
                  className="absolute top-full left-0 w-64 rounded-lg shadow-lg border border-white/10 py-2 backdrop-blur-sm"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, 
                    rgba(45, 45, 45, 0.95), 
                    rgba(58, 58, 58, 0.95), 
                    rgba(71, 71, 71, 0.95), 
                    rgba(84, 84, 84, 0.95), 
                    rgba(97, 97, 97, 0.95), 
                    rgba(110, 110, 110, 0.95), 
                    rgba(123, 123, 123, 0.95), 
                    rgba(136, 136, 136, 0.95)
                  )`
                  }}
                >
                  <div className="absolute -top-2 left-0 right-0 h-2 bg-transparent" aria-hidden />
                  {serviceLinks.map((service) => {
                    const href = (service.href === "/services/property-marketing" || service.href === "/services/property-management" || service.href === "/services/property-consultation" || service.href === "/services/legal-services" || service.href === "/services/property-sourcing" || service.href === "/services/nri-services") ? service.href : "/"
                    return (
                      <Link
                        key={service.label}
                        href={href}
                        className="block px-4 py-2 text-gray-300 hover:bg-gray-900 transition-colors"
                        onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                      >
                        {service.label}
                      </Link>
                    )
                  })}
                </div>
              )}
            </li>
            <li>
              <Link
                href="/properties"
                className="text-gray-300 transition-colors"
                onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "")}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link href="/#testimonials" className="text-gray-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = hoverColor} onMouseLeave={(e) => e.currentTarget.style.color = ''}>
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-gray-300 transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = hoverColor} onMouseLeave={(e) => e.currentTarget.style.color = ''}>
                Blog
              </Link>
            </li>
            <li>
              <Link
                href="/pe-listings"
                className="text-white px-4 py-2 rounded-lg transition-colors"
                style={{ backgroundColor: '#D89E28' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#C28E23'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#D89E28'}
              >
                List/Search Property
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D89E28]"
            aria-label="Toggle navigation"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 backdrop-blur-sm" style={{
          backgroundImage: `linear-gradient(to bottom, 
            rgba(45, 45, 45, 0.95), 
            rgba(58, 58, 58, 0.95), 
            rgba(71, 71, 71, 0.95), 
            rgba(84, 84, 84, 0.95), 
            rgba(97, 97, 97, 0.95), 
            rgba(110, 110, 110, 0.95), 
            rgba(123, 123, 123, 0.95), 
            rgba(136, 136, 136, 0.95)
          )`
        }}>
          <div className="px-6 py-6 space-y-6">
            <div className="space-y-4 text-base text-gray-200">
              <Link href="/" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/about-us" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                About Us
              </Link>
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.3em] text-[#D89E28]/80">Services</p>
                <div className="space-y-2 pl-3 text-sm text-gray-300">
                  {serviceLinks.map((service) => {
                    const href = (service.href === "/services/property-marketing" || service.href === "/services/property-management" || service.href === "/services/property-consultation" || service.href === "/services/legal-services" || service.href === "/services/property-sourcing" || service.href === "/services/nri-services") ? service.href : "/"
                    return (
                      <Link
                        key={service.label}
                        href={href}
                        className="block"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {service.label}
                      </Link>
                    )
                  })}
                </div>
              </div>
              <Link
                href="/properties"
                className="block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Properties
              </Link>
              <Link href="/#testimonials" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                Testimonials
              </Link>
              <Link href="/blog" className="block" onClick={() => setIsMobileMenuOpen(false)}>
                Blog
              </Link>
            </div>
            <Link
              href="/pe-listings"
              className="block text-center text-white px-4 py-2 rounded-lg mt-3"
              style={{ backgroundColor: '#D89E28' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              List/Search Property
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
