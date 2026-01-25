import Link from "next/link"
import { Star, MapPin } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { formatIndianNumberFull } from "@/lib/utils"
import { optimizeCloudinaryUrl } from "@/lib/image-loader"

type PropertyCardProps = {
  id: string
  slug: string
  title: string
  category: string
  type: string
  transactionType: string
  price: string
  rawPrice?: number
  description: string
  photos: string[]
  featuredPhoto?: string | null
  location: {
    address: string
    area: string
    city: string
    state: string
    pincode: string
  }
  specs: {
    bedrooms: number
    bathrooms: number
    area: string
    yearBuilt: string
  }
  extendedSpecs?: Array<{ label: string; value: string }>
  certificationStatus?: string
  acres?: number
  guntas?: number
}

export function PropertyCard({
  slug,
  title,
  category,
  type,
  transactionType,
  price,
  rawPrice,
  description,
  photos,
  featuredPhoto,
  location,
  specs,
  extendedSpecs = [],
  certificationStatus,
  acres,
  guntas,
}: PropertyCardProps) {
  const isCertified = certificationStatus === 'certified'
  const transactionLabel = transactionType === 'sale' ? 'FOR SALE' : transactionType === 'rent' ? 'FOR RENT' : 'FOR LEASE'
  const transactionColorClass =
    transactionType === 'sale'
      ? 'bg-red-500/90'
      : transactionType === 'rent'
        ? 'bg-blue-500/90'
        : 'bg-purple-500/90'

  const locationText = location.area
    ? `${location.area}, ${location.city}, ${location.state}`
    : `${location.city}, ${location.state}`

  const mainPhoto = featuredPhoto || photos[0] || '/placeholder.jpg'
  const doorFacing = extendedSpecs.find(s => s.label === 'Door')?.value || ''
  const sba = specs.area

  // Determine category type for conditional display
  const categoryLower = category?.toLowerCase() || ''
  const isAgricultural = categoryLower === 'agricultural'
  const isCommercial = categoryLower === 'commercial'
  const isIndustrial = categoryLower === 'industrial'
  const isHouse = categoryLower === 'residential' && (type.toLowerCase().includes('house') || type.toLowerCase().includes('villa') || type.toLowerCase().includes('bungalow'))

  return (
    <Link href={`/properties/${slug}`} className="group h-full block">
      <div className="relative h-full bg-white rounded-none overflow-hidden transition-all duration-500 hover:shadow-2xl border border-neutral-100 hover:border-neutral-200 flex flex-col">
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={optimizeCloudinaryUrl(mainPhoto, 1000, 85)}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
        </div>

        {/* Badges below photo */}
        <div className="flex items-center justify-between px-5 pt-3">
          {isCertified && (
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-none text-[9px] font-medium uppercase tracking-wider text-[#2d2d2d] shadow-sm">
              <Star className="h-2.5 w-2.5 fill-[#D89E28] text-[#D89E28]" />
              <span>PE-Certified</span>
            </div>
          )}
          <div className={`px-2.5 py-1 rounded-none text-[9px] font-medium uppercase tracking-wider text-white shadow-sm backdrop-blur-md ${transactionColorClass}`}>
            {transactionLabel}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-5 flex flex-col flex-grow relative">
          {/* Title & Location */}
          <div className="mb-4">
            <h3 className="text-base font-medium text-[#2d2d2d] line-clamp-2 leading-snug group-hover:text-[#D89E28] transition-colors mb-2">
              {(title || `${category} ${type} in ${location.area || location.city}`).replace(/[""]/g, '')}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-neutral-500 font-light">
              <MapPin className="h-3.5 w-3.5 flex-shrink-0 text-[#D89E28]" />
              <span className="line-clamp-1">{locationText}</span>
            </div>

            <div className="mt-3">
              <p className="text-lg font-medium text-[#2d2d2d] tracking-tight" style={category?.toLowerCase() === 'project' ? { fontFamily: 'Arial, sans-serif' } : undefined}>
                {rawPrice !== undefined ? (
                  <>
                    <span style={{ fontFamily: 'Arial, sans-serif' }}>₹</span> {formatIndianNumberFull(rawPrice)}
                    {transactionType === 'rent' && <span className="text-xs font-light text-neutral-500"> /mo</span>}
                  </>
                ) : (
                  category?.toLowerCase() === 'project' ? price.replace(/₹\s*/g, '') : price
                )}
              </p>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="mt-auto pt-4 border-t border-dashed border-neutral-200">
            <div className="flex flex-wrap items-center justify-between gap-y-2 text-xs text-neutral-600 font-light">
              {isAgricultural ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-none bg-[#D89E28]" />
                    <span>{acres ? `${acres} Acres` : ''} {guntas ? `${guntas} Guntas` : ''}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-neutral-100 px-2 py-0.5 rounded text-[10px] uppercase tracking-wide text-neutral-500">Agri</span>
                  </div>
                </>
              ) : (
                <>
                  {/* Bedrooms */}
                  {(isHouse || (!isCommercial && !isIndustrial && !isAgricultural)) && specs.bedrooms > 0 && (
                    <div className="flex items-center gap-1.5 bg-neutral-50 px-2.5 py-1.5 rounded-none">
                      <span className="font-medium text-[#2d2d2d]">{specs.bedrooms}</span>
                      <span className="text-neutral-400">Beds</span>
                    </div>
                  )}

                  {/* Bathrooms - Optional, if available in specs, otherwise skip */}
                  {(isHouse || (!isCommercial && !isIndustrial && !isAgricultural)) && specs.bathrooms > 0 && (
                    <div className="flex items-center gap-1.5 bg-neutral-50 px-2.5 py-1.5 rounded-none">
                      <span className="font-medium text-[#2d2d2d]">{specs.bathrooms}</span>
                      <span className="text-neutral-400">Baths</span>
                    </div>
                  )}

                  {/* Area */}
                  {sba && sba !== 'N/A' && (
                    <div className="flex items-center gap-1.5 bg-neutral-50 px-2.5 py-1.5 rounded-none">
                      <span className="font-medium text-[#2d2d2d]">{sba}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}



