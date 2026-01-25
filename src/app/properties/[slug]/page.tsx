import { notFound, redirect } from "next/navigation"
import { Metadata } from "next"
import Image from "next/image"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PropertyDetails, PropertyGallery, PropertyHeader, PropertyMap } from "@/components/property"
import { PropertyAgent } from "@/components/property/property-agent"
import { FormattedDescription } from "@/components/property/FormattedDescription"
import PropertyFAQ from "@/components/PropertyFAQ"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Property } from "@/app/properties/data"
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from "@/lib/appwrite"
import { formatIndianNumber } from "@/lib/utils"

type PropertyPageProps = {
  params: Promise<{ slug: string }>
}

// Revalidate every 10 seconds (ISR - Incremental Static Regeneration)
export const revalidate = 10

// Generate metadata for SEO
export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params

  try {
    const { databases } = createServerClient()

    // Try to fetch SEO document by slug (for new properties)
    const seoDocuments = await databases.listDocuments(
      DATABASE_ID,
      COLLECTIONS.PROPERTY_SEO,
      [Query.equal('slug', slug), Query.limit(1)]
    )

    let seoData = null
    let prop = null

    if (seoDocuments.documents.length > 0) {
      // New property with SEO data
      seoData = seoDocuments.documents[0]
      try {
        prop = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_LISTINGS,
          seoData.$id
        )
      } catch {
        return {
          title: 'Property Not Found',
          description: 'The property you are looking for does not exist.',
        }
      }
    } else {
      // Fallback: Try to find property by slug in PROPERTY_LISTINGS (for old properties only)
      const properties = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_LISTINGS,
        [Query.equal('slug', slug), Query.limit(1)]
      )

      if (properties.documents.length === 0) {
        return {
          title: 'Property Not Found',
          description: 'The property you are looking for does not exist.',
        }
      }

      prop = properties.documents[0]

      // Try to get SEO document by property ID
      try {
        seoData = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_SEO,
          prop.$id
        )
      } catch {
        // SEO document doesn't exist - will use fallbacks
        seoData = null
      }
    }

    // Try 3: Fallback - Try to get property directly by ID
    // This handles cases where the sitemap uses ID because slug is missing
    if (!prop) {
      try {
        prop = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_LISTINGS,
          slug // Treat the slug param as an ID
        )

        // If successful, try to get SEO data for this ID
        if (prop) {
          try {
            seoData = await databases.getDocument(
              DATABASE_ID,
              COLLECTIONS.PROPERTY_SEO,
              prop.$id
            )
          } catch {
            // SEO document doesn't exist
          }
        }
      } catch (e) {
        // Not a valid ID or document not found
      }
    }

    // Prioritize property listing data, use SEO data as fallback for metadata
    const title = (prop.title || seoData?.meta_title || 'Property for Sale/Rent').replace(/^["']|["']$/g, '')
    const description = (prop.description?.substring(0, 160) || seoData?.meta_description || 'View property details')
    const keywords = seoData?.meta_keywords || (prop.usps ? (Array.isArray(prop.usps) ? prop.usps.join(', ') : prop.usps) : '')
    const ogImage = seoData?.og_image || (prop.photos ? prop.photos.split(/,\s*/)[0] : '/og-default.jpg')
    const canonicalUrl = seoData?.canonical_url || `${process.env.NEXT_PUBLIC_BASE_URL || 'https://perealtors.com'}/properties/${slug}`

    return {
      title,
      description,
      keywords: typeof keywords === 'string' ? keywords : keywords.join(', '),
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: 'PE Realtors',
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        locale: 'en_IN',
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [ogImage],
      },
      alternates: {
        canonical: canonicalUrl,
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'PE Realtors - Property Listing',
      description: 'Find your dream property with PE Realtors',
    }
  }
}

type PropertyWithSEO = Property & {
  seoData?: {
    meta_title?: string
    meta_description?: string
    meta_keywords?: string
    og_image?: string
    canonical_url?: string
  }
}

async function getPropertyBySlug(slug: string): Promise<PropertyWithSEO | null> {
  try {
    const { databases } = createServerClient()

    let prop = null

    // PROPERTY_SEO is the SINGLE SOURCE OF TRUTH for slug
    // Try 1: Find SEO document by slug (primary method)
    let seoDoc = null
    try {
      const seoDocuments = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_SEO,
        [Query.equal('slug', slug), Query.limit(1)]
      )

      if (seoDocuments.documents.length > 0) {
        seoDoc = seoDocuments.documents[0]
        try {
          prop = await databases.getDocument(
            DATABASE_ID,
            COLLECTIONS.PROPERTY_LISTINGS,
            seoDoc.$id
          )
        } catch (e) {
          console.log('SEO found but property not found:', e)
        }
      }
    } catch (e) {
      console.log('Error querying PROPERTY_SEO:', e)
    }

    // Try 2: Fallback - Find property by slug in PROPERTY_LISTINGS (for old properties only)
    // This is only for backward compatibility with old data
    if (!prop) {
      try {
        const properties = await databases.listDocuments(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_LISTINGS,
          [Query.equal('slug', slug), Query.limit(1)]
        )

        if (properties.documents.length > 0) {
          prop = properties.documents[0]
          // Try to get SEO document by property ID
          try {
            seoDoc = await databases.getDocument(
              DATABASE_ID,
              COLLECTIONS.PROPERTY_SEO,
              prop.$id
            )
            console.log('[Property] Found SEO document in Try 2:', {
              propertyId: prop.$id,
              seoSlug: seoDoc?.slug,
              hasSlug: !!seoDoc?.slug
            })
          } catch {
            // SEO document doesn't exist for this old property
            seoDoc = null
          }
        }
      } catch (e) {
        console.log('Error querying PROPERTY_LISTINGS by slug:', e)
      }
    }

    // Also check if accessed by document ID - need to get SEO document even if prop found in Try 1 or 2
    // This handles the case where user accesses via document ID but property was found earlier
    if (slug.length === 20 && prop && !seoDoc) {
      try {
        seoDoc = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_SEO,
          slug
        )
        console.log('[Property] Found SEO document by document ID:', {
          id: slug,
          seoSlug: seoDoc?.slug,
          hasSlug: !!seoDoc?.slug
        })
      } catch {
        // SEO document doesn't exist
        seoDoc = null
      }
    }

    // Try 3: Last resort - try to get by document ID if slug looks like an ID
    if (!prop) {
      try {
        prop = await databases.getDocument(
          DATABASE_ID,
          COLLECTIONS.PROPERTY_LISTINGS,
          slug
        )
        // Try to get SEO document
        try {
          seoDoc = await databases.getDocument(
            DATABASE_ID,
            COLLECTIONS.PROPERTY_SEO,
            slug
          )
          console.log('[Property] Found SEO document by ID:', {
            id: slug,
            seoSlug: seoDoc?.slug,
            hasSlug: !!seoDoc?.slug
          })
        } catch (e) {
          console.log('[Property] SEO document not found for ID:', slug)
          seoDoc = null
        }
      } catch (e) {
        console.log('Error getting property by ID:', e)
      }
    }

    if (!prop) {
      return null
    }

    // If accessed by document ID but SEO slug exists, redirect to SEO slug FIRST
    // This ensures we always use the SEO-friendly slug in the URL
    // Check this BEFORE using propertySlug to avoid any issues
    if (slug.length === 20 && seoDoc?.slug && seoDoc.slug !== slug) {
      // Redirect to SEO-friendly slug if accessed via document ID
      console.log(`[Property] Redirecting from document ID ${slug} to SEO slug: ${seoDoc.slug}`)
      redirect(`/properties/${seoDoc.slug}`)
    }

    // Use slug from SEO document (single source of truth) or fallback to property slug
    const propertySlug = seoDoc?.slug || prop.slug || prop.$id

    // If SEO document exists but has no slug, log warning (shouldn't happen with new properties)
    if (seoDoc && !seoDoc.slug) {
      console.warn('[Property] SEO document exists but has no slug for property:', prop.$id)
    }

    // Use CSM details from property, fallback to default PE Realtors
    const agent = {
      name: prop.peteam_csm_name || 'PE Realtors',
      role: prop.CSM_designation || 'Customer Success Manager',
      initials: prop.peteam_csm_name
        ? prop.peteam_csm_name.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2)
        : 'PE',
      phone: prop.peteam_csm_no || '+91 6364003399',
      email: 'pe@perealtors.com',
      photo: prop.csm_photo || null,
    }


    const categoryValue = typeof prop.category === 'string' ? prop.category.toLowerCase() : ''


    const isProject = categoryValue === 'project'


    const projectPricingRaw = typeof prop.project_pricing === 'string' ? prop.project_pricing.trim() : ''


    const projectPrice = projectPricingRaw


      ? (projectPricingRaw.startsWith('₹') ? projectPricingRaw : `₹ ${projectPricingRaw}`)


      : ''



    const price = isProject && projectPrice


      ? projectPrice


      : prop.sale_price


        ? `₹${formatIndianNumber(prop.sale_price)}`


        : prop.rent_price


          ? `₹${formatIndianNumber(prop.rent_price)} /- per month`


          : prop.lease_price


            ? `₹${formatIndianNumber(prop.lease_price)}`


            : 'Price on request'

    // Extract negotiable flags (check both typo and correct spelling)
    const priceNegotiable = prop.sale_price_negotiable || prop.rent_price_negotiable || false
    const depositNegotiable = prop.deposit_negotiable || prop.deposit_negoitable || false
    const deposit = prop.deposit || undefined
    const maintenance = prop.maintenance || undefined
    // Check both typo and correct spelling
    const isAvailableImmediately = prop.is_available_immediately === true || prop.is_available_immediately === 'Yes' || prop.is_avaialble_immediately === true || prop.is_avaialble_immediately === 'Yes' || false
    const availabilityDate = prop.availability_date || undefined
    const acres = prop.acers || undefined
    const guntas = prop.guntas || undefined
    const multipleUnits = prop.multiple_units === true || prop.multiple_units === 'true' || false
    const units = prop.units || undefined
    const poojaRoom = prop.pooja_room === true || prop.pooja_room === 'true' || false
    const gatedCommunity = prop.gated_community === true || prop.gated_community === 'true' || false
    const duplex = prop.duplex === true || prop.duplex === 'true' || false
    const modularKitchen = prop.modular_kitchen === true || prop.modular_kitchen === 'true' || false
    const carParkingAvailable = prop.car_parking_available === true || prop.car_parking_available === 'true' || false

    // Handle photos - split by comma (with or without space) and filter empty
    const photos = prop.photos
      ? prop.photos.split(/,\s*/).filter((p: string) => p.trim())
      : []

    // Remove featured_photo from photos array if it exists to avoid duplicates
    const featuredPhoto = prop.featured_photo ? prop.featured_photo.trim() : null
    const filteredPhotos = featuredPhoto
      ? photos.filter((p: string) => p.trim() !== featuredPhoto)
      : photos

    // Build media array - start with featured_photo if it exists
    const media: Array<{ type: 'image' | 'video'; url: string; alt: string }> = []

    // Add featured_photo first if it exists
    if (featuredPhoto) {
      media.push({
        type: 'image' as const,
        url: featuredPhoto,
        alt: `${prop.title || 'Property'} - Featured Image`,
      })
    }

    // Add remaining photos
    filteredPhotos.forEach((photo: string, index: number) => {
      media.push({
        type: 'image' as const,
        url: photo.trim(),
        alt: `${prop.title || 'Property'} - Image ${index + 1}`,
      })
    })

    if (prop.youtube_link) {
      const youtubeId = prop.youtube_link.includes('youtube.com/watch?v=')
        ? prop.youtube_link.split('v=')[1]?.split('&')[0]
        : prop.youtube_link.includes('youtu.be/')
          ? prop.youtube_link.split('youtu.be/')[1]?.split('?')[0]
          : null

      if (youtubeId) {
        media.unshift({
          type: 'video' as const,
          url: youtubeId,
          alt: `${prop.title || 'Property'} - Video tour`,
        })
      }
    }

    const extendedSpecs = [
      // Only show car parking number if available, don't show "Car Parking Available: Yes" separately
      ((prop.car_parking_available === true || prop.car_parking_available === 'true') && prop.car_parking_number)
        ? { label: 'Car Parking', value: prop.car_parking_number.toString() }
        : null,
      prop.door_facing != null ? { label: 'Door Facing', value: prop.door_facing.charAt(0).toUpperCase() + prop.door_facing.slice(1) } : null,
      prop.property_floor != null && prop.property_floor !== '' && String(prop.property_floor).toLowerCase() !== 'null' ? {
        label: 'Floor',
        value: `${prop.property_floor}${prop.total_floors ? ` of ${prop.total_floors}` : ''}`
      } : null,
      prop.total_floors ? { label: 'Total Floors', value: prop.total_floors.toString() } : null,
      prop.lift ? { label: 'Lift', value: 'Yes' } : null,
      prop.super_built_up_area != null ? { label: 'Super Built-up Area', value: `${prop.super_built_up_area.toLocaleString('en-IN')} sq ft` } : null,
      prop.carpet_area != null ? { label: 'Carpet Area', value: `${prop.carpet_area.toLocaleString('en-IN')} sq ft` } : null,
      prop.uds_sqft != null ? { label: 'UDS', value: `${prop.uds_sqft.toLocaleString('en-IN')} sq ft` } : null,
      prop.property_age ? { label: 'Age', value: prop.property_age } : null,
      prop.flooring != null ? { label: 'Flooring', value: prop.flooring } : null,
      prop.construction_type != null ? { label: 'Construction Type', value: prop.construction_type } : null,
      prop.plot_facing != null ? { label: 'Plot Facing', value: prop.plot_facing.charAt(0).toUpperCase() + prop.plot_facing.slice(1) } : null,
      prop.site_facing != null ? { label: 'Site Facing', value: prop.site_facing.charAt(0).toUpperCase() + prop.site_facing.slice(1) } : null,
      prop.furnishing != null ? { label: 'Furnishing', value: prop.furnishing } : null,
      prop.pooja_room === true || prop.pooja_room === 'true' ? { label: 'Pooja Room', value: 'Yes' } : null,
      prop.gated_community === true || prop.gated_community === 'true' ? { label: 'Gated Community', value: 'Yes' } : null,
      prop.duplex === true || prop.duplex === 'true' ? { label: 'Duplex', value: 'Yes' } : null,
      prop.modular_kitchen === true || prop.modular_kitchen === 'true' ? { label: 'Modular Kitchen', value: 'Yes' } : null,
      prop.road_width != null ? { label: 'Road Width', value: `${prop.road_width} ft` } : null,
      prop.balconies != null ? { label: 'Balconies', value: prop.balconies.toString() } : null,
      prop.toilet != null ? { label: 'Toilets', value: prop.toilet.toString() } : null,
    ].filter((spec): spec is { label: string; value: string } => spec !== null)

    const usps = prop.usps ? prop.usps.split(', ').filter((u: string) => u.trim()) : []
    const amenities = prop.amenities ? prop.amenities.split(', ').filter((a: string) => a.trim()) : []

    // Use google_location_pin_frontend if available, otherwise fallback to google_location or default
    const defaultMapUrl = 'https://www.google.com/maps?q=Bengaluru,+Karnataka&output=embed'

    let mapEmbedUrl = defaultMapUrl

    if (prop.google_location_pin_frontend) {
      const locationPin = prop.google_location_pin_frontend.trim()

      // If it's already a full embed URL (with output=embed or /embed), use it directly
      if (locationPin.includes('google.com/maps') && (locationPin.includes('output=embed') || locationPin.includes('/embed'))) {
        mapEmbedUrl = locationPin
      }
      // If it's a Google Maps share link (maps.google.com or goo.gl/maps), convert to embed
      else if (locationPin.includes('maps.google.com') || locationPin.includes('goo.gl/maps') || locationPin.includes('google.com/maps/')) {
        try {
          // Extract the query parameter or path
          const url = new URL(locationPin)
          const query = url.searchParams.get('q') || url.searchParams.get('ll') || url.pathname.split('/').filter(p => p).pop()
          if (query) {
            mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
          } else {
            mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(locationPin)}&output=embed`
          }
        } catch {
          // If URL parsing fails, treat as search query
          mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(locationPin)}&output=embed`
        }
      }
      // If it's coordinates (lat,lng format)
      else if (/^-?\d+\.?\d*,\s*-?\d+\.?\d*$/.test(locationPin)) {
        const [lat, lng] = locationPin.split(',').map((c: string) => c.trim())
        mapEmbedUrl = `https://www.google.com/maps?q=${lat},${lng}&output=embed`
      }
      // Otherwise, treat it as a place name/address and use it as search query
      else {
        mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(locationPin)}&output=embed`
      }
    } else if (prop.google_location) {
      // Fallback to google_location if google_location_pin_frontend is not available
      if (prop.google_location.includes('google.com/maps') && (prop.google_location.includes('output=embed') || prop.google_location.includes('/embed'))) {
        mapEmbedUrl = prop.google_location
      } else {
        mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(prop.google_location)}&output=embed`
      }
    }

    // Get SEO data if available
    let seoData = null
    if (seoDoc) {
      seoData = {
        meta_title: seoDoc.meta_title || undefined,
        meta_description: seoDoc.meta_description || undefined,
        meta_keywords: seoDoc.meta_keywords || undefined,
        og_image: seoDoc.og_image || undefined,
        canonical_url: seoDoc.canonical_url || undefined,
      }
    }

    const property: PropertyWithSEO = {
      slug: propertySlug, // Use slug from PROPERTY_SEO (single source of truth)
      propertyId: prop.property_id || prop.$id,
      title: prop.title || 'Untitled Property',
      category: prop.category ? prop.category.charAt(0).toUpperCase() + prop.category.slice(1) : 'Residential',
      type: prop.category_type ? prop.category_type.split('_').map((word: string) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Apartment',
      price,
      rawPrice: categoryValue === 'project' ? undefined : (prop.sale_price || prop.rent_price || prop.lease_price || undefined),
      transactionType: prop.transaction_type || undefined,
      description: prop.description || '',
      seoData: seoData || undefined, // Include SEO data
      features: amenities,
      media: media,
      location: {
        address: prop.short_address || prop.address_for_frontend || prop.area || '',
        city: prop.city || 'Bengaluru',
        state: prop.state || 'Karnataka',
        pincode: prop.pincode || '',
      },
      specs: {
        bedrooms: prop.bedrooms || 0,
        bathrooms: prop.bathrooms || 0,
        area: prop.super_built_up_area
          ? `${prop.super_built_up_area.toLocaleString('en-IN')} sq ft`
          : prop.total_site_area
            ? `${prop.total_site_area.toLocaleString('en-IN')} sq ft`
            : 'N/A',
        yearBuilt: prop.property_age || 'N/A',
      },
      mapEmbedUrl,
      googleLocationPin: prop.google_location_pin_frontend || prop.google_location || undefined,
      agent,
      uniqueSellingPropositions: usps,
      extendedSpecs,
      amenities,
      certificationStatus: prop.certification_status || undefined,
      documentStatus: [
        prop.title_legal ? { label: 'Title', value: prop.title_legal } : null,
        prop.other_title ? { label: 'Ownership', value: prop.other_title } : null,
        prop.existing_loan === true ? { label: 'Loan', value: 'Existing Loan' } : null,
      ].filter((status): status is { label: string; value: string } => status !== null),
      rentalYield: prop.rent_yielding ? `₹${prop.rent_yielding.toLocaleString('en-IN')} per month` : undefined,
      floorPlanImage: (prop.floor_plan || prop.floor_plan_image) ? {
        url: (prop.floor_plan || prop.floor_plan_image).trim(),
        alt: `${prop.title || 'Property'} Floor Plan`,
      } : undefined,
      brochureLink: ((prop.brochure_link || prop.brouchure_link) && typeof (prop.brochure_link || prop.brouchure_link) === 'string' && (prop.brochure_link || prop.brouchure_link).trim() !== '') ? (prop.brochure_link || prop.brouchure_link).trim() : undefined,
      connectivity: prop.nearest_location ? [prop.nearest_location] : [],
      connectivityPhotos: (prop.connectivity_photo && typeof prop.connectivity_photo === 'string' && prop.connectivity_photo.trim() !== '')
        ? prop.connectivity_photo.split(/,\s*/).filter((p: string) => p.trim())
        : [],
      connectivityText: (prop.connectivity_text && typeof prop.connectivity_text === 'string' && prop.connectivity_text.trim() !== '')
        ? prop.connectivity_text.trim()
        : undefined,
      loanAvailability: prop.existing_loan ? 'No' : 'Yes',
      marketedBy: 'PE Realtors',
      serviceChargesNote: 'Service charges applicable',
      rentTerms: prop.rent_terms || undefined,
      ownerExpectation: prop.owner_expectation || undefined,
      projectName: prop.project_name || undefined,
      projectType: prop.project_type || undefined,
      projectLogo: prop.project_logo || undefined,
      // Check both typo and correct spelling for is_odd_dimention/dimension
      siteDimensions: (prop.total_site_area || prop.site_width || prop.site_breadth || prop.is_odd_dimention || prop.is_odd_dimension) ? {
        totalSiteArea: prop.total_site_area || undefined,
        isOddDimension: prop.is_odd_dimension === true || prop.is_odd_dimension === 'Yes' || prop.is_odd_dimention === true || prop.is_odd_dimention === 'Yes' || false,
        siteWidth: prop.site_width || undefined,
        siteBreadth: prop.site_breadth || undefined,
        northSide: prop.north_side_sft || undefined,
        eastSide: prop.east_side_sft || undefined,
        southSide: prop.south_side_sft || undefined,
        westSide: prop.west_side_sft || undefined,
      } : undefined,
      deposit: deposit,
      priceNegotiable: priceNegotiable,
      depositNegotiable: depositNegotiable,
      maintenance: maintenance,
      isAvailableImmediately: isAvailableImmediately,
      availabilityDate: availabilityDate,
      acres: acres,
      guntas: guntas,
      multipleUnits: multipleUnits,
      units: units,
      poojaRoom: poojaRoom,
      gatedCommunity: gatedCommunity,
      duplex: duplex,
      modularKitchen: modularKitchen,
      carParkingAvailable: carParkingAvailable,
      siteBoundaryPhoto: (prop.site_boundary_photo && typeof prop.site_boundary_photo === 'string' && prop.site_boundary_photo.trim() !== '')
        ? prop.site_boundary_photo.trim()
        : undefined,
      reraId: prop.rera_id || undefined,
    }

    return property
  } catch (error) {
    console.error('Error fetching property:', error)
    return null
  }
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
  return { rating: 4.8, reviewCount: 200 }
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params
  const googleRatingData = await getGoogleRatingData()
  const property = await getPropertyBySlug(slug)

  if (!property) {
    notFound()
  }

  const { title, price, category, type, location, media, description, uniqueSellingPropositions, specs, seoData } = property

  const locationLine = `${location.address}, ${location.city}, ${location.state}`
  const siteBaseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.perealtors.com'
  const propertyUrl = `${siteBaseUrl}/properties/${slug}`

  // Use title from PROPERTY_LISTINGS as primary, fallback to meta_title for SEO
  const displayTitle = title || seoData?.meta_title || 'Property Listing' // Prioritize title from property listing
  const seoDescription = seoData?.meta_description || description // Use meta_description for SEO
  const seoKeywords = seoData?.meta_keywords || ''
  const ogImage = seoData?.og_image || media[0]?.url || '/residential.svg'
  const canonicalUrl = seoData?.canonical_url || propertyUrl

  const structuredTitle = seoData?.meta_title || displayTitle
  const structuredDescription = seoData?.meta_description || seoDescription

  const priceNumber =
    property.rawPrice ??
    (() => {
      const n = Number(price.replace(/[^0-9]/g, ''))
      return Number.isFinite(n) ? n : undefined
    })()

  const floorSizeText = typeof specs.area === 'string' ? specs.area : ''

  // Generate JSON-LD structured data for SEO (use SEO-optimized fields)
  const listingJsonLd = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: structuredTitle,
    description: structuredDescription,
    url: canonicalUrl,
    image: ogImage,
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: location.city,
      addressRegion: location.state,
      postalCode: location.pincode,
      addressCountry: "IN",
    },
    numberOfRooms: specs.bedrooms || undefined,
    numberOfBathroomsTotal: specs.bathrooms || undefined,
    floorSize: floorSizeText
      ? {
        "@type": "QuantitativeValue",
        value: floorSizeText,
        unitText: "sq ft",
      }
      : undefined,
    offers: {
      "@type": "Offer",
      price: priceNumber ?? undefined,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: canonicalUrl,
    },
    brand: "PE Realtors",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleRatingData.rating.toString(),
      reviewCount: googleRatingData.reviewCount.toString(),
    },
    amenityFeature:
      property.amenities?.map((amenity: string) => ({
        "@type": "LocationFeatureSpecification",
        name: amenity,
      })) || [],
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7]">
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingJsonLd) }}
      />

      {/* Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: siteBaseUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Properties',
                item: `${siteBaseUrl}/properties`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: category,
                item: `${siteBaseUrl}/properties?category=${category.toLowerCase()}`,
              },
              {
                '@type': 'ListItem',
                position: 4,
                name: displayTitle, // Use SEO title
                item: canonicalUrl, // Use canonical URL
              },
            ],
          }),
        }}
      />

      <Header />

      {/* Breadcrumb Navigation - Hidden visually but present for SEO */}
      <nav className="sr-only">
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/properties">Properties</a></li>
          <li><a href={`/properties?category=${category.toLowerCase()}`}>{category}</a></li>
          <li>{displayTitle}</li>
        </ol>
      </nav>

      <main className="bg-[#F7F7F7]">
        <PropertyHeader
          propertyId={property.propertyId}
          title={displayTitle}
          price={price}
          category={category}
          type={type}
          location={locationLine}
          transactionType={property.transactionType}
          uniqueSellingPropositions={uniqueSellingPropositions}
          slug={property.slug}
          certificationStatus={property.certificationStatus}
        />

        {media.length > 0 && (
          <section className="bg-[#F7F7F7]">
            <PropertyGallery media={media} certificationStatus={property.certificationStatus} />
          </section>
        )}

        <section className="bg-[#F7F7F7] pt-3 pb-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-base uppercase tracking-[0.15em] text-[#D89E28]/70 mb-4 text-left">Property overview</p>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
              <div className="space-y-4">
                <PropertyDetails property={property} />
              </div>
              <div className="space-y-4">
                <PropertyMap mapEmbedUrl={property.mapEmbedUrl} googleLocationPin={property.googleLocationPin} />
                <PropertyAgent
                  agent={property.agent}
                  propertyId={property.propertyId}
                  propertyTitle={property.title}
                  propertySlug={property.slug}
                  reraId={property.reraId}
                />
                <Card className="border border-white/10 shadow-lg bg-white/95 backdrop-blur transition-all duration-500 hover:border-[#D89E28]/50">
                  <CardContent className="flex flex-col items-center justify-center pt-2 pb-6 space-y-4">
                    <p className="text-xs text-gray-600 font-light">Powered by</p>
                    <div className="relative h-[55px] w-[180px]">
                      <Image
                        src="/pelistings.png"
                        alt="Listings"
                        unoptimized
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="w-full px-4">
                      <div className="h-px bg-gray-200 my-2"></div>
                    </div>
                    <Link href="/list-property" className="px-4">
                      <Button className="bg-[#D89E28] hover:bg-[#C28E23] text-white px-6">
                        List Your Property
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-light text-[#2d2d2d] mb-4">Why you may need to consider this property</h2>
              <FormattedDescription
                content={description}
                className="text-sm text-gray-600 leading-relaxed"
              />
            </div>
            <div className="rounded-2xl border border-[#D89E28]/20 bg-[#D89E28]/10 p-6 text-[#2d2d2d]">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-[#D89E28]">Experience</p>
              <p className="mt-2 text-base leading-relaxed text-[#2d2d2d]/80">
                Pair this exclusive listing with PE Realtors&apos; certified services. Our experts ensure every document is verified,
                every negotiation is transparent, and every step is personalized for your goals.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <PropertyFAQ
          category={category}
          propertyType={type}
          location={location.city}
        />
      </main>

      <Footer />
    </div>
  )
}

