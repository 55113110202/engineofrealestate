"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react"
import { gtagReportConversion } from "@/components/google-analytics"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="text-gray-300 relative overflow-hidden" style={{
      backgroundImage: 'linear-gradient(to bottom, #2d2d2d, #3a3a3a, #474747, #545454, #616161, #6e6e6e, #7b7b7b, #888888)'
    }}>
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
        <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute w-64 h-64 rounded-full opacity-15 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '50%', right: '20%', animationDuration: '12s', animationDelay: '4s' }} />
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-6 md:pt-8 md:pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <img
              src="/perealtorslogo.png"
              alt="PE Realtors"
              width={150}
              height={50}
              className="h-12 w-auto mb-4"
            />
            <p className="text-sm leading-relaxed mb-4">
              Your trusted partner for all property-related services. We provide expert consultation, legal services,
              and property management solutions.
            </p>
            <div className="flex gap-4">
              <Link
                href="https://www.facebook.com/PERealtors/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.instagram.com/perealtors/?igsh=MXd0OG5wczF5OXpwYQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="https://www.youtube.com/@PERealtors"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-light text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-amber-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-amber-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/properties" className="hover:text-amber-500 transition-colors text-sm">
                  Properties
                </Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-amber-500 transition-colors text-sm">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-500 transition-colors text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-light text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services/property-consultation"
                  className="hover:text-amber-500 transition-colors text-sm"
                >
                  Property Consultation
                </Link>
              </li>
              <li>
                <Link href="/services/legal-services" className="hover:text-amber-500 transition-colors text-sm">
                  Legal Services
                </Link>
              </li>
              <li>
                <Link href="/services/property-management" className="hover:text-amber-500 transition-colors text-sm">
                  Property Management Service
                </Link>
              </li>
              <li>
                <Link href="/services/property-sourcing" className="hover:text-amber-500 transition-colors text-sm">
                  Property Sourcing Services
                </Link>
              </li>
              <li>
                <Link href="/services/property-marketing" className="hover:text-amber-500 transition-colors text-sm">
                  Focused-Property Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/nri-services" className="hover:text-amber-500 transition-colors text-sm">
                  NRI Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-light text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-light text-white mb-1">Registered Office:</p>
                  <p>#329, 21st Main, JP Nagar 2nd Stage, Mysore Karnataka. 570008</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-light text-white mb-1">Corporate Office:</p>
                  <p>No.2932/A, Second Floor, 14th Main Road, R.P.C layout, Attiguppe, Vijayanagar, Bengaluru, Karnataka 560104</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-light text-white mb-1">Branch Office [Bengaluru South]:</p>
                  <p>No.24, 5th cross, 2nd Phase, J.P.Nagar, Bangalore 560078</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm space-y-1">
                  <a href="tel:+916364003399" className="block hover:text-amber-500 transition-colors" onClick={() => gtagReportConversion()}>
                    +91 6364003399
                  </a>
                  <a href="tel:+916364895022" className="block hover:text-amber-500 transition-colors" onClick={() => gtagReportConversion()}>
                    +91 6364895022
                  </a>
                  <a href="tel:+916364098590" className="block hover:text-amber-500 transition-colors" onClick={() => gtagReportConversion()}>
                    +91 6364098590
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <a href="mailto:pe@perealtors.com" className="text-sm hover:text-amber-500 transition-colors" onClick={() => gtagReportConversion()}>
                  pe@perealtors.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © {currentYear} PE Realtors. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy-policy" className="hover:text-amber-500 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-amber-500 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
