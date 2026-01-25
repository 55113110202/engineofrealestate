"use client"

import { useState } from "react"
import {
  ArrowUpDown,
  Bath,
  Bed,
  Building2,
  Calendar,
  Car,
  Clock4,
  DoorClosed,
  Info,
  Layers,
  MapPin,
  Maximize,
  Ruler,
  IndianRupee,
  Shield,
  CheckCircle,
  ChefHat,
  Sparkles,
  Navigation,
  FileText,
  Download,
  Wallet,
  X,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Property, PropertyExtendedSpec } from "@/app/properties/data"
import { formatIndianNumber, numberToWords } from "@/lib/utils"
import { FormattedDescription } from "./FormattedDescription"

type PropertyDetailsProps = {
  property: Property
}

export function PropertyDetails({ property }: PropertyDetailsProps) {
  const [isSiteBoundaryLightboxOpen, setIsSiteBoundaryLightboxOpen] = useState(false)
  const [isFloorPlanLightboxOpen, setIsFloorPlanLightboxOpen] = useState(false)
  const [selectedConnectivityPhoto, setSelectedConnectivityPhoto] = useState<string | null>(null)

  const {
    price,
    rawPrice,
    category,
    type,
    specs,
    description,
    features,
    location,
    uniqueSellingPropositions = [],
    extendedSpecs = [],
    amenities = [],
    documentStatus = [],
    rentalYield,
    floorPlanImage,
    brochureLink,
    connectivity = [],
    connectivityPhotos = [],
    connectivityText,
    transactionType,
    deposit,
    priceNegotiable,
    depositNegotiable,
    maintenance,
    rentTerms,
    ownerExpectation,
    isAvailableImmediately,
    availabilityDate,
    acres,
    guntas,
    multipleUnits,
    units,
    poojaRoom,
    gatedCommunity,
    duplex,
    modularKitchen,
    carParkingAvailable,
    projectName,
    projectType,
    projectLogo,
    siteDimensions,
    certificationStatus,
    siteBoundaryPhoto,
  } = property

  const normalizedAmenities = amenities.flatMap((amenity) =>
    amenity.split(",").map((item) => item.trim()).filter(Boolean)
  )

  const formattedRentTerms = rentTerms
    ? rentTerms
      .split(".")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((item) => `${item}.`)
      .join("\n")
    : ""

  // Get balconies from extendedSpecs if available and value is above 0
  const balconiesSpec = extendedSpecs.find(spec => spec.label.toLowerCase().includes('balcon'))
  const balconiesCount = balconiesSpec ? parseInt(balconiesSpec.value) : 0
  const shouldShowBalconies = balconiesSpec && balconiesCount > 0

  // Get UDS and Door facing from extendedSpecs for primary specs
  const udsSpec = extendedSpecs.find(spec => spec.label.toLowerCase().trim() === 'uds')
  const doorFacingSpec = extendedSpecs.find(spec => {
    const normalized = spec.label.toLowerCase().trim()
    return (normalized.includes('door') && normalized.includes('facing')) || normalized === 'door facing'
  })

  const primarySpecs = [
    specs.bedrooms != null && specs.bedrooms > 0 ? { label: "Bedrooms", value: specs.bedrooms.toString(), icon: Bed } : null,
    specs.area && specs.area !== 'N/A' && (typeof specs.area === 'string' ? specs.area.trim() !== '' : true) ? { label: "SBA", value: specs.area, icon: Maximize } : null,
    udsSpec && udsSpec.value && udsSpec.value !== 'N/A' && (typeof udsSpec.value === 'string' ? udsSpec.value.trim() !== '' : true) ? { label: udsSpec.label, value: udsSpec.value, icon: Ruler } : null,
    doorFacingSpec && doorFacingSpec.value && doorFacingSpec.value !== 'N/A' && (typeof doorFacingSpec.value === 'string' ? doorFacingSpec.value.trim() !== '' : true) ? { label: doorFacingSpec.label, value: doorFacingSpec.value, icon: Navigation } : null,
    specs.bathrooms != null && specs.bathrooms > 0 ? { label: "Bathrooms", value: specs.bathrooms.toString(), icon: Bath } : null,
    shouldShowBalconies ? { label: balconiesSpec.label, value: balconiesSpec.value, icon: Building2 } : null,
  ].filter((spec): spec is { label: string; value: string; icon: typeof Bed } => spec !== null)

  const iconForLabel = (label: string) => {
    const normalized = label.trim().toLowerCase()
    if (normalized.includes("car")) return Car
    if (normalized === "door" && !normalized.includes("facing")) return DoorClosed
    if (normalized.includes("door") && normalized.includes("facing")) return Navigation
    if (normalized.includes("facing") && (normalized.includes("plot") || normalized.includes("site"))) return Navigation
    if (normalized === "floor" || normalized.includes("total floors")) return Building2
    if (normalized === "lift") return ArrowUpDown
    if (normalized === "uds") return Ruler
    if (normalized === "age") return Clock4
    if (normalized.includes("flooring")) return Layers
    if (normalized.includes("unit")) return Building2
    if (normalized.includes("pooja")) return Sparkles
    if (normalized.includes("gated")) return Building2
    if (normalized.includes("duplex")) return Building2
    if (normalized.includes("modular") || normalized.includes("kitchen")) return ChefHat
    if (normalized.includes("site") && (normalized.includes("length") || normalized.includes("breadth"))) return Ruler
    if (normalized.includes("road")) return Car
    if (normalized.includes("balcony")) return Building2
    if (normalized.includes("toilet")) return Bath
    if (normalized.includes("construction")) return Building2
    if (normalized.includes("plot") && normalized.includes("facing")) return Navigation
    if (normalized.includes("site") && normalized.includes("facing")) return Navigation
    if (normalized.includes("furnishing")) return Layers
    if (normalized.includes("super") || normalized.includes("built-up")) return Maximize
    if (normalized.includes("carpet")) return Ruler
    return Info
  }

  const extendedWithIcons = extendedSpecs
    .filter((spec) => {
      // Filter out "Super Built-up Area" if SBA is already shown in primary specs
      if (specs.area && specs.area !== 'N/A' && (typeof specs.area === 'string' ? specs.area.trim() !== '' : true)) {
        const normalizedLabel = spec.label.trim().toLowerCase()
        if (normalizedLabel.includes('super') && normalizedLabel.includes('built-up')) {
          return false
        }
      }
      // Filter out balconies as it's now in primary specs
      const normalizedLabel = spec.label.trim().toLowerCase()
      if (normalizedLabel.includes('balcon')) {
        return false
      }
      // Filter out UDS as it's now in primary specs
      if (normalizedLabel === 'uds') {
        return false
      }
      // Filter out Door facing as it's now in primary specs
      if ((normalizedLabel.includes('door') && normalizedLabel.includes('facing')) || normalizedLabel === 'door facing') {
        return false
      }
      return spec.value && spec.value !== 'N/A' && (typeof spec.value === 'string' ? spec.value.trim() !== '' : true)
    })
    .map((spec) => ({
      ...spec,
      icon: iconForLabel(spec.label),
    }))

  // Add multiple units info if applicable
  const unitsSpec = multipleUnits && units ? {
    label: 'Units',
    value: `${units} ${units === 1 ? 'Unit' : 'Units'}`,
    icon: Building2
  } : null

  const combinedSpecs = [
    ...primarySpecs,
    ...(unitsSpec ? [unitsSpec] : []),
    ...extendedWithIcons
  ]

  const isRent = transactionType?.toLowerCase() === 'rent'
  const isLease = transactionType?.toLowerCase() === 'lease'
  const isRentOrLease = isRent || isLease
  const isAgricultural = category?.toLowerCase() === 'agricultural'
  const isResidentialOrCommercial = category?.toLowerCase() === 'residential' || category?.toLowerCase() === 'commercial'
  const isAgriculturalLandSale = category?.toLowerCase() === 'agricultural' && transactionType?.toLowerCase() === 'sale' && type?.toLowerCase().includes('land')
  const isHouseSale = transactionType?.toLowerCase() === 'sale' && type?.toLowerCase().includes('house')
  const showDeposit = isRent && deposit !== undefined
  const showAvailability = isRentOrLease && isResidentialOrCommercial && (isAvailableImmediately || availabilityDate)
  const showLandMeasurement = isAgriculturalLandSale && (acres !== undefined || guntas !== undefined)
  const showCoreSpecs = !isAgricultural
  const showSiteDimension = siteDimensions && (siteDimensions.totalSiteArea || siteDimensions.siteWidth || siteDimensions.siteBreadth || siteDimensions.isOddDimension)

  // Format price: extract number and suffix, format number in Indian system (K, lakh, crore)
  const formatPrice = (priceStr: string) => {
    const match = priceStr.match(/₹\s*([\d,]+(?:\.[\d]+)?)\s*(.*)/)
    if (match) {
      // Remove commas and parse the number
      const numStr = match[1].replace(/,/g, '')
      const num = parseFloat(numStr)
      if (!isNaN(num)) {
        const formattedNum = formatIndianNumber(num)
        // Split number and suffix (K, lakh, crore)
        const suffixMatch = formattedNum.match(/^([\d.]+)\s*(K|lakh|crore)?$/)
        if (suffixMatch) {
          const numberPart = suffixMatch[1]
          const suffixPart = suffixMatch[2]
          return (
            <>
              <span style={{ fontFamily: 'Arial, sans-serif' }} className="inline-block text-2xl text-[#2d2d2d] align-middle">₹</span> {numberPart}{suffixPart && <span className="text-base font-normal text-gray-600"> {suffixPart}</span>}{match[2] ? <span className="text-sm font-normal text-gray-600"> {match[2]}</span> : ''}
            </>
          )
        }
        return (
          <>
            <span style={{ fontFamily: 'Arial, sans-serif' }} className="inline-block text-2xl text-[#2d2d2d] align-middle">₹</span> {formattedNum}{match[2] ? <span className="text-sm font-normal text-gray-600"> {match[2]}</span> : ''}
          </>
        )
      }
      return (
        <>
          <span style={{ fontFamily: 'Arial, sans-serif' }} className="inline-block text-2xl text-[#2d2d2d] align-middle">₹</span> {match[1]}{match[2] ? <span className="text-sm font-normal text-gray-600"> {match[2]}</span> : ''}
        </>
      )
    }
    return priceStr
  }

  // Helper function to format amount with rupee icon
  const formatAmount = (amount: number, showPerMonth = false) => {
    const formatted = formatIndianNumber(amount)
    const suffixMatch = formatted.match(/^([\d.]+)\s*(K|lakh|crore)?$/)
    if (suffixMatch) {
      const numberPart = suffixMatch[1]
      const suffixPart = suffixMatch[2]
      return (
        <div className="flex items-baseline gap-1.5">
          <span style={{ fontFamily: 'Arial, sans-serif' }} className="text-xl text-[#2d2d2d]">₹</span>
          <span className="text-2xl font-medium text-[#2d2d2d]">{numberPart}</span>
          {suffixPart && <span className="text-lg font-light text-gray-600">{suffixPart}</span>}
          {showPerMonth && <span className="text-sm font-normal text-gray-500 ml-1">per month</span>}
        </div>
      )
    }
    return (
      <div className="flex items-baseline gap-1.5">
        <span style={{ fontFamily: 'Arial, sans-serif' }} className="text-xl text-[#2d2d2d]">₹</span>
        <span className="text-2xl font-medium text-[#2d2d2d]">{formatted}</span>
        {showPerMonth && <span className="text-sm font-normal text-gray-500 ml-1">per month</span>}
      </div>
    )
  }

  // Extract price number for formatting
  const extractPriceNumber = (priceStr: string): number | null => {
    // Try to match formatted Indian numbers (K, lakh, crore)
    const formattedMatch = priceStr.match(/₹\s*([\d.]+)\s*(K|lakh|crore)/i)
    if (formattedMatch) {
      const num = parseFloat(formattedMatch[1])
      const suffix = formattedMatch[2].toLowerCase()
      if (!isNaN(num)) {
        if (suffix === 'k') return num * 1000
        if (suffix === 'lakh') return num * 100000
        if (suffix === 'crore') return num * 10000000
      }
    }

    // Fallback: try to match plain number
    const match = priceStr.match(/₹\s*([\d,]+(?:\.[\d]+)?)/)
    if (match) {
      const numStr = match[1].replace(/,/g, '')
      const num = parseFloat(numStr)
      return !isNaN(num) ? num : null
    }
    return null
  }

  // Use rawPrice if available, otherwise extract from formatted price string
  const isProjectCategory = category?.toLowerCase() === 'project'
  const priceNumber = isProjectCategory ? null : (rawPrice !== undefined ? rawPrice : extractPriceNumber(price))
  const formatNumberWithCommas = (num: number): string => {
    return num.toLocaleString('en-IN')
  }

  return (
    <Card className="border-0 shadow-none bg-white financial_card overflow-hidden">
      <CardHeader className="pb-1">
        {/* Pricing Section - Mobile Optimized */}
        <div className="relative overflow-hidden">
          {/* Price Heading */}
          <div className="mb-2">
            <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.05em' }}>
              {isRent ? 'Rent per month' : isLease ? 'Lease Amount' : 'Expected sale price'}
            </span>
          </div>
          <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>

          {/* Main Price */}
          <div className="mb-2 flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 bg-[#D89E28] px-2.5 py-1.5 rounded-none text-[1.6875rem] md:text-[2.025rem] font-light text-white tracking-tight" style={category?.toLowerCase() === 'project' ? { fontFamily: 'Arial, sans-serif' } : undefined}>
              {category?.toLowerCase() !== 'project' && (
                <><span style={{ fontFamily: 'Arial, sans-serif' }} className="font-light">₹</span>{' '}</>
              )}
              {priceNumber !== null ? formatNumberWithCommas(priceNumber) : price.replace(/₹\s*/g, '')}
              {/* Negotiable Badge */}
              {(priceNegotiable || depositNegotiable) && (
                <Badge variant="outline" className="text-[8px] font-light uppercase tracking-wide text-white border-white/50 px-1.5 py-0.5">
                  Nego
                </Badge>
              )}
            </span>
          </div>

          {/* Amount in Words */}
          {priceNumber !== null && (
            <div className="mb-4">
              <span className="text-sm text-gray-500 font-light leading-relaxed">
                {numberToWords(priceNumber)}
              </span>
            </div>
          )}

          {/* Maintenance and Deposit - Stacked on Mobile */}
          {(showDeposit || maintenance) && (
            <div className="flex flex-col gap-3 pt-3 border-t border-gray-100">
              {maintenance && (() => {
                const maintenanceWords = numberToWords(maintenance)
                return (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-wide text-[#D89E28] font-light" style={{ letterSpacing: '0.05em' }}>Maintenance</span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-base font-light text-[#2d2d2d]">
                        <span style={{ fontFamily: 'Arial, sans-serif' }}>₹</span> {formatNumberWithCommas(maintenance)}
                      </span>
                      <span className="text-xs text-gray-500 font-light">({maintenanceWords})</span>
                    </div>
                  </div>
                )
              })()}

              {showDeposit && deposit && (() => {
                const depositWords = numberToWords(deposit)
                return (
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-wide text-[#D89E28] font-light" style={{ letterSpacing: '0.05em' }}>Deposit</span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-base font-light text-[#2d2d2d]">
                        <span style={{ fontFamily: 'Arial, sans-serif' }}>₹</span> {formatNumberWithCommas(deposit)}
                      </span>
                      <span className="text-xs text-gray-500 font-light">({depositWords})</span>
                    </div>
                  </div>
                )
              })()}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="relative z-10 pt-0">
        {showCoreSpecs && (
          <div className="space-y-2 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Core Specifications</span>
            </div>
            <div className="h-px w-16 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse"></div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {combinedSpecs.map((spec, index) => {
                const normalizedLabel = spec.label.toLowerCase().trim()
                const isHighlighted =
                  normalizedLabel === 'bedrooms' ||
                  normalizedLabel === 'sba' ||
                  normalizedLabel === 'uds' ||
                  (normalizedLabel.includes('door') && normalizedLabel.includes('facing'))

                return (
                  <div
                    key={index}
                    className={`group flex items-center gap-3 p-3 border transition-all duration-300 ${isHighlighted
                      ? 'bg-[#FDF9F2] border-[#D89E28]/20 hover:border-[#D89E28]/40 hover:bg-[#FDF9F2]/80'
                      : 'bg-white border-gray-200 hover:border-[#D89E28]/30'
                      }`}
                  >
                    <div className={`shrink-0 flex items-center justify-center h-10 w-10 border transition-all duration-300 rounded-full ${isHighlighted
                      ? 'bg-[#D89E28]/10 border-[#D89E28]/30 group-hover:bg-[#D89E28]/15 group-hover:border-[#D89E28]/40'
                      : 'bg-gray-50 border-gray-200 group-hover:bg-[#FDF9F2] group-hover:border-[#D89E28]/30'
                      }`}>
                      <spec.icon className={`h-4 w-4 transition-colors ${isHighlighted
                        ? 'text-[#D89E28] group-hover:text-[#C28E23]'
                        : 'text-gray-600 group-hover:text-[#D89E28]'
                        }`} />
                    </div>

                    <div className="flex flex-col min-w-0">
                      <span className={`text-xs uppercase tracking-wide ${isHighlighted
                        ? 'text-[#D89E28]/80'
                        : 'text-gray-500'
                        }`} style={{ letterSpacing: '0.03em' }}>
                        {spec.label}
                      </span>
                      <span className="text-base font-medium text-[#2d2d2d]">
                        {spec.value}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className={`flex flex-col gap-3 ${showCoreSpecs ? 'pt-3 mt-3 border-t border-gray-100' : 'pt-0'}`}>
          {(projectName || projectType || projectLogo) && (
            <section>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Project</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="flex items-center">
                {/* Left - Logo */}
                {projectLogo && (
                  <>
                    <div className="flex-1 flex justify-center">
                      <img
                        src={projectLogo}
                        alt={projectName || "Project Logo"}
                        width={80}
                        height={80}
                        className="object-contain max-h-20"
                      />
                    </div>
                    {(projectName || projectType) && (
                      <div className="h-10 w-px bg-gray-200 mx-4"></div>
                    )}
                  </>
                )}
                {/* Middle - Project Name */}
                {projectName && (
                  <>
                    <div className="flex-1 flex flex-col items-center text-center">
                      <span className="text-xs text-muted-foreground font-light uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Name</span>
                      <span className="font-light text-[#2d2d2d] text-base">{projectName}</span>
                    </div>
                    {projectType && (
                      <div className="h-10 w-px bg-gray-200 mx-4"></div>
                    )}
                  </>
                )}
                {/* Right - Project Type */}
                {projectType && (
                  <div className="flex-1 flex flex-col items-center text-center">
                    <span className="text-xs text-muted-foreground font-light uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Type</span>
                    <span className="font-light text-[#2d2d2d] text-base">{projectType}</span>
                  </div>
                )}
              </div>
            </section>
          )}

          {showSiteDimension && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Site Dimension</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="space-y-1">
                {siteDimensions.totalSiteArea && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground font-light">Total Site Area</span>
                    <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.totalSiteArea.toLocaleString('en-IN')} sq ft</span>
                  </div>
                )}
                {!siteDimensions.isOddDimension && siteDimensions.siteWidth && siteDimensions.siteBreadth && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground font-light">Dimension</span>
                    <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.siteWidth} ft (length) X {siteDimensions.siteBreadth} ft (breadth)</span>
                  </div>
                )}
                {siteDimensions.isOddDimension && (
                  <div className="grid grid-cols-2 gap-4">
                    {siteDimensions.northSide && (
                      <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground font-light">North Side</span>
                        <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.northSide} ft</span>
                      </div>
                    )}
                    {siteDimensions.eastSide && (
                      <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground font-light">East Side</span>
                        <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.eastSide} ft</span>
                      </div>
                    )}
                    {siteDimensions.southSide && (
                      <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground font-light">South Side</span>
                        <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.southSide} ft</span>
                      </div>
                    )}
                    {siteDimensions.westSide && (
                      <div className="flex flex-col">
                        <span className="text-sm text-muted-foreground font-light">West Side</span>
                        <span className="font-light text-[#2d2d2d] text-base">{siteDimensions.westSide} ft</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}

          {showLandMeasurement && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Land Measurement</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="grid grid-cols-2 gap-3">
                {acres !== undefined && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground font-light">Acres</span>
                    <span className="font-light text-[#2d2d2d] text-base">{acres}</span>
                  </div>
                )}
                {guntas !== undefined && (
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground font-light">Guntas</span>
                    <span className="font-light text-[#2d2d2d] text-base">{guntas}</span>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className="space-y-1 border-t border-gray-100 pt-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>
                {category?.toLowerCase() === 'project' ? 'About this project' : 'About this property'}
              </span>
            </div>
            <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
            <FormattedDescription
              content={description || ''}
              className="text-muted-foreground font-light leading-relaxed text-sm sm:text-base"
            />
          </section>

          {normalizedAmenities.length > 0 && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Amenities</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700 font-light">
                {normalizedAmenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 bg-[#D89E28]" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {showAvailability && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Availability</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="text-sm text-gray-700 font-light">
                {isAvailableImmediately ? (
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 bg-green-500"></span>
                    <span className="font-light text-[#2d2d2d]">Available Immediately</span>
                  </div>
                ) : availabilityDate ? (
                  <div className="flex flex-col">
                    <span className="text-muted-foreground font-light">Available From</span>
                    <span className="font-light text-[#2d2d2d] text-base">
                      {new Date(availabilityDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                ) : null}
              </div>
            </section>
          )}

          {isRentOrLease && ownerExpectation && ownerExpectation.trim() !== '' && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Owner Expectations</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="flex flex-wrap gap-2">
                {ownerExpectation.split(',').map((expectation, index) => {
                  const trimmed = expectation.trim()
                  if (!trimmed) return null
                  return (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200 text-xs text-gray-600 font-light"
                    >
                      {trimmed}
                    </span>
                  )
                })}
              </div>
            </section>
          )}

          {isRentOrLease && formattedRentTerms && formattedRentTerms.trim() !== '' && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>
                  {isRent ? 'Rental Terms & Conditions' : 'Lease Terms & Conditions'}
                </span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="text-sm text-gray-700 font-light leading-relaxed whitespace-pre-line">
                {formattedRentTerms}
              </div>
            </section>
          )}

          {documentStatus.length > 0 && !isRentOrLease && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Legal Status</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {documentStatus.map((status) => (
                  <div key={status.label} className="flex flex-col">
                    <span className="text-sm text-muted-foreground font-light">{status.label}</span>
                    <span className="font-light text-[#2d2d2d]">{status.value}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {rentalYield && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Rental Yield</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <p className="text-sm text-gray-600 font-light">
                Estimated rental yield: <span className="font-light text-[#2d2d2d]">{rentalYield}</span>
              </p>
            </section>
          )}

          {brochureLink && brochureLink.trim() !== '' && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Brochure</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <a
                href={brochureLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D89E28] text-white rounded-md hover:bg-[#b58b30] transition-colors text-sm font-light"
              >
                <Download className="h-4 w-4" />
                Download Brochure
              </a>
            </section>
          )}

          {floorPlanImage && (
            <section className="space-y-1 border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Floor Plan</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setIsFloorPlanLightboxOpen(true)}
                  className="relative w-full aspect-video overflow-hidden cursor-pointer group"
                >
                  <img
                    src={floorPlanImage.url}
                    alt={floorPlanImage.alt || "Property floor plan"}
                    className="absolute inset-0 w-full h-full object-contain object-left group-hover:opacity-90 transition-opacity"
                  />
                </button>
              </div>
            </section>
          )}

          {isFloorPlanLightboxOpen && floorPlanImage && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 cursor-pointer"
              onClick={() => setIsFloorPlanLightboxOpen(false)}
            >
              <button
                type="button"
                className="fixed top-6 right-6 z-[110] p-2 bg-white text-black rounded-full shadow-lg hover:bg-gray-200 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFloorPlanLightboxOpen(false)
                }}
                aria-label="Close floor plan"
              >
                <X className="h-6 w-6" />
              </button>
              <div
                className="max-w-7xl w-full max-h-[90vh] flex items-center justify-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full flex justify-center">
                  <img
                    src={floorPlanImage.url}
                    alt={floorPlanImage.alt || "Property floor plan"}
                    className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                  />
                </div>
              </div>
            </div>
          )}

          {siteBoundaryPhoto && typeof siteBoundaryPhoto === 'string' && siteBoundaryPhoto.trim() !== '' && (
            <section className="space-y-1 border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Site Boundary</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <button
                type="button"
                onClick={() => setIsSiteBoundaryLightboxOpen(true)}
                className="w-full overflow-hidden border-2 border-[#E6E6EA] bg-[#FAFAFC] rounded-lg hover:border-[#D89E28]/50 transition-colors cursor-pointer group"
              >
                <img
                  src={siteBoundaryPhoto}
                  alt="Site boundary"
                  width={1200}
                  height={800}
                  className="w-full object-cover group-hover:opacity-90 transition-opacity"
                />
              </button>
            </section>
          )}

          {isSiteBoundaryLightboxOpen && siteBoundaryPhoto && typeof siteBoundaryPhoto === 'string' && siteBoundaryPhoto.trim() !== '' && (
            <div
              className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 px-4"
              onClick={() => setIsSiteBoundaryLightboxOpen(false)}
            >
              <button
                type="button"
                className="fixed top-6 right-6 z-[110] p-2 bg-white text-black rounded-full shadow-lg hover:bg-gray-200 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsSiteBoundaryLightboxOpen(false)
                }}
                aria-label="Close site boundary photo"
              >
                <X className="h-6 w-6" />
              </button>
              <div
                className="max-w-6xl w-full max-h-[90vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full">
                  <img
                    src={siteBoundaryPhoto}
                    alt="Site boundary"
                    className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}

          {connectivity.length > 0 && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Landmark</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <ul className="space-y-1.5 text-sm text-gray-600 font-light">
                {connectivity.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-[#D89E28] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {connectivityPhotos.length > 0 && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Connectivity</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {connectivityPhotos.map((photo, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedConnectivityPhoto(photo.trim())}
                    className="relative w-full aspect-video overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={photo.trim()}
                      alt={`Connectivity ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-contain object-left group-hover:opacity-90 transition-opacity"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {selectedConnectivityPhoto && (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 cursor-pointer"
              onClick={() => setSelectedConnectivityPhoto(null)}
            >
              {/* Close Button - Using standard button for maximum reliability */}
              <button
                type="button"
                className="fixed top-6 right-6 z-[110] p-2 bg-white text-black rounded-full shadow-lg hover:bg-gray-200 transition-colors"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedConnectivityPhoto(null)
                }}
                aria-label="Close connectivity photo"
              >
                <X className="h-6 w-6" />
              </button>

              <div
                className="max-w-7xl w-full max-h-[90vh] flex items-center justify-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative w-full h-full flex justify-center">
                  <img
                    src={selectedConnectivityPhoto}
                    alt="Connectivity Details"
                    className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                  />
                </div>
              </div>
            </div>
          )}

          {connectivityText && connectivityText.trim() !== '' && (
            <section className="border-t border-gray-100 pt-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Connectivity Details</span>
              </div>
              <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
              <div className="text-sm text-gray-700 font-light leading-relaxed whitespace-pre-line">
                {connectivityText}
              </div>
            </section>
          )}

          <section className="space-y-1 text-sm text-gray-700 font-light border-t border-gray-100 pt-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-light uppercase tracking-wide text-[#D89E28]" style={{ letterSpacing: '0.1em' }}>Location details</span>
            </div>
            <div className="h-px w-12 bg-gradient-to-r from-[#D89E28] to-transparent animate-pulse mb-2"></div>
            <p>{location.address}</p>
            <p>
              {location.city}, {location.state} - {location.pincode}
            </p>
          </section>
        </div>
      </CardContent>
    </Card>
  )
}

type SpecProps = {
  icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>
  label: string
  value: string
}

function Spec({ icon: IconComponent, label, value }: SpecProps) {
  const IconToRender = IconComponent || Info
  return (
    <div className="group relative overflow-hidden bg-white p-3 transition-all duration-300 border-2 border-gray-100 hover:border-[#D89E28]/30 h-full">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 bg-[#D89E28]/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-[#D89E28]/10" />
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#FDF9F2] text-[#D89E28] group-hover:bg-[#D89E28] group-hover:text-white transition-colors duration-300 border-2 border-gray-100">
          <IconToRender className="h-4 w-4" strokeWidth={2} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-light uppercase tracking-wide text-gray-400 group-hover:text-[#D89E28] transition-colors leading-tight mb-0.5" style={{ letterSpacing: '0.05em' }}>{label}</p>
          <p className="font-light text-[#2d2d2d] text-sm leading-tight">{value}</p>
        </div>
      </div>
    </div>
  )
}




