"use client"

import { Share2, MapPin, MessageCircle, Twitter, Facebook, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ContactInquiryModal } from "@/components/property/contact-inquiry-modal"

type PropertyHeaderProps = {
  propertyId?: string
  title: string
  price: string
  category: string
  type: string
  location: string
  transactionType?: string
  uniqueSellingPropositions?: string[]
  slug?: string
  certificationStatus?: string
}

export function PropertyHeader({
  propertyId,
  title,
  price,
  category,
  type,
  location,
  transactionType,
  uniqueSellingPropositions = [],
  slug,
  certificationStatus
}: PropertyHeaderProps) {
  const normalizedUSPs = uniqueSellingPropositions.flatMap((usp) =>
    usp.split(",").map((item) => item.trim()).filter(Boolean)
  )
  // Determine status label based on transactionType from database
  let statusLabel = "For Sale"
  if (transactionType) {
    const normalizedType = transactionType.toLowerCase()
    if (normalizedType === "rent") {
      statusLabel = "For Rent"
    } else if (normalizedType === "lease") {
      statusLabel = "For Lease"
    } else if (normalizedType === "sale") {
      statusLabel = "For Sale"
    }
  } else {
    // Fallback to price-based detection if transactionType is not available
    const isMonthlyPricing = price.toLowerCase().includes("per month")
    statusLabel = isMonthlyPricing ? "For Rent" : "For Sale"
  }

  // Get the current URL
  const getPropertyUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}/properties/${slug}`
    }
    return `https://perealtors.com/properties/${slug}`
  }

  const shareMessage = "Hey, I saw this property on perealtors"
  const propertyUrl = getPropertyUrl()
  const shareText = `${shareMessage} ${propertyUrl}`

  // Share URLs
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}&quote=${encodeURIComponent(shareMessage)}`

  const handleShare = (url: string) => {
    window.open(url, '_blank', 'width=600,height=400')
  }

  return (
    <section className="relative bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,158,40,0.12),_transparent_60%)]" aria-hidden />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4 flex-1 min-w-0 w-full">
            <div className="inline-block">
              <div className="w-16 h-0.5 bg-[#D89E28] mb-3"></div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center bg-[#D89E28] px-4 py-1.5 text-xs font-light text-white uppercase tracking-wide" style={{ letterSpacing: '0.1em' }}>
                {statusLabel}
              </span>
              <span className="text-xs uppercase tracking-wide text-[#D89E28]/90 font-light" style={{ letterSpacing: '0.15em' }}>
                {category} • {type}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight text-balance tracking-tight" style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}>
              {title.replace(/^["']|["']$/g, '')}
            </h1>
            <div className="flex flex-col gap-3 text-sm font-light">
              <span className="inline-flex items-center gap-2 text-base text-white/90">
                <MapPin className="h-4 w-4 text-[#D89E28]" />
                {location}
              </span>
              {normalizedUSPs.length > 0 && (
                <div className="relative overflow-hidden w-full">
                  <h3 className="text-xs font-light text-white mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>KEY POINTS / USPs</h3>
                  <div className="flex items-center gap-2 animate-scroll-left-to-right-fast whitespace-nowrap">
                    {[...normalizedUSPs, ...normalizedUSPs].map((usp, index) => (
                      <span
                        key={`${usp}-${index}`}
                        className="inline-flex items-center bg-[#D89E28]/30 text-white text-xs font-light px-3 py-1 backdrop-blur flex-shrink-0 uppercase tracking-wide"
                        style={{ letterSpacing: '0.05em' }}
                      >
                        {usp}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            {propertyId && (
              <div className="w-full mt-4">
                <p className="text-xs text-white/60 font-light tracking-wide" style={{ letterSpacing: '0.05em', textAlign: 'left' }}>
                  Property ID: <span className="text-[#D89E28]">{propertyId}</span>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <ContactInquiryModal
                    propertyId={propertyId}
                    propertyTitle={title}
                    propertySlug={slug}
                  />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/10 hover:text-white h-8 w-8"
                        aria-label="Share property"
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-48">
                      <DropdownMenuItem
                        onClick={() => handleShare(whatsappUrl)}
                        className="cursor-pointer"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        WhatsApp
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleShare(twitterUrl)}
                        className="cursor-pointer"
                      >
                        <Twitter className="mr-2 h-4 w-4" />
                        Twitter
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleShare(facebookUrl)}
                        className="cursor-pointer"
                      >
                        <Facebook className="mr-2 h-4 w-4" />
                        Facebook
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  {certificationStatus === 'certified' && (
                    <div className="flex items-center gap-1.5">
                      <CheckCircle className="h-4 w-4 text-[#D89E28]" />
                      <span className="text-xs font-light text-white">PE-Certified</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

