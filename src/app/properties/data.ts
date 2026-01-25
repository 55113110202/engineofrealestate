export type PropertyMedia = {
  type: "image" | "video"
  url: string
  alt?: string
}

export type PropertySpecs = {
  bedrooms: number
  bathrooms: number
  area: string
  yearBuilt: string
}

export type PropertyLocation = {
  address: string
  city: string
  state: string
  pincode: string
}

export type PropertyAgent = {
  name: string
  role: string
  initials?: string
  phone?: string
  email?: string
  photo?: string | null
}

export type PropertyExtendedSpec = {
  label: string
  value: string
}

export type PropertyDocumentStatus = {
  label: string
  value: string
}

export type Property = {
  slug: string
  propertyId?: string
  title: string
  category: string
  type: string
  price: string
  rawPrice?: number
  transactionType?: string
  description: string
  features: string[]
  media: PropertyMedia[]
  location: PropertyLocation
  specs: PropertySpecs
  mapEmbedUrl: string
  googleLocationPin?: string
  agent: PropertyAgent
  uniqueSellingPropositions?: string[]
  extendedSpecs?: PropertyExtendedSpec[]
  amenities?: string[]
  documentStatus?: PropertyDocumentStatus[]
  certificationStatus?: string
  rentalYield?: string
  floorPlanImage?: {
    url: string
    alt?: string
  }
  brochureLink?: string
  connectivity?: string[]
  connectivityPhotos?: string[]
  connectivityText?: string
  loanAvailability?: string
  marketedBy?: string
  serviceChargesNote?: string
  rentTerms?: string
  ownerExpectation?: string
  deposit?: number
  priceNegotiable?: boolean
  depositNegotiable?: boolean
  maintenance?: number
  isAvailableImmediately?: boolean
  availabilityDate?: string
  acres?: number
  guntas?: number
  multipleUnits?: boolean
  units?: number
  poojaRoom?: boolean
  gatedCommunity?: boolean
  duplex?: boolean
  modularKitchen?: boolean
  carParkingAvailable?: boolean
  projectName?: string
  projectType?: string
  projectLogo?: string
  siteDimensions?: {
    totalSiteArea?: number
    isOddDimension?: boolean
    siteWidth?: number
    siteBreadth?: number
    northSide?: number
    eastSide?: number
    southSide?: number
    westSide?: number
  }
  siteBoundaryPhoto?: string
  reraId?: string
}

export const demoProperties: Property[] = [
  {
    slug: "signature-residence-indiranagar",
    title: "Signature Residence Off 100 Feet Road",
    category: "Residential",
    type: "Independent Villa",
    price: "₹75,000 /- per month",
    description:
      "Discover living in Indiranagar, Bengaluru. This east-facing signature residence rests on a tree-lined lane just off 100 Feet Road, blending contemporary architecture with warm, natural finishes. Double-height living areas, a private work lounge, and a skylit internal courtyard create pockets of serenity in the heart of the city.",
    features: [
      "Club House",
      "Gym",
      "Security",
      "Walking Track",
    ],
    media: [
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1600&q=80",
        alt: "Bengaluru villa facade with landscaped greens",
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1600&q=80",
        alt: "Open-plan living and dining with garden views",
      },
      {
        type: "video",
        url: "wBG-hz4GmRs",
        alt: "Walkthrough tour",
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=80",
        alt: "Custom kitchen with breakfast counter",
      },
      {
        type: "image",
        url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1600&q=80",
        alt: "Sunlit master suite opening to private terrace",
      },
    ],
    location: {
      address: "27, 7th Main Road, Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      area: "4,000 sq ft",
      yearBuilt: "2006",
    },
    uniqueSellingPropositions: [
      "Good Undivided Land Share (UDS)",
      "Clear Titles",
      "Excellent Location",
      "East Facing",
      "Vaastu Compliant",
    ],
    extendedSpecs: [
      { label: "Car Parking", value: "1" },
      { label: "Door", value: "East" },
      { label: "Floor", value: "3rd" },
      { label: "Lift", value: "1" },
      { label: "UDS", value: "570 sq ft" },
      { label: "Age", value: "18 Years" },
      { label: "Flooring", value: "Vitrified" },
    ],
    amenities: [
      "Club House",
      "Gym",
      "Security",
      "Walking Track",
    ],
    documentStatus: [
      { label: "BBMP A Khata", value: "Available" },
      { label: "Ownership", value: "Freehold Property" },
      { label: "Loan", value: "No Existing Loan" },
    ],
    rentalYield: "₹30,000 per month",
    floorPlanImage: {
      url: "https://lifeofanarchitect.com/wp-content/uploads/2015/12/Modern-House-Drawings-Bob-Borson-A201.jpg",
      alt: "Architectural floor plan layout",
    },
    connectivity: [
      "ATAL Metro Line: Main Station just 300 m",
      "Metro Name: Mantri Square Malleshwaram",
      "Green Line: Main Station just 300 m",
    ],
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9276826213606!2d77.63853257512062!3d12.976698315454058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae140cf36dc4bf%3A0x6d1bd1e2e7c318e!2s100%20Feet%20Rd%2C%20HAL%202nd%20Stage%2C%20Indiranagar%2C%20Bengaluru%2C%20Karnataka%20560038!5e0!3m2!1sen!2sin!4v1730400000000!5m2!1sen!2sin",
    agent: {
      name: "PE Realtors",
      role: "Certified Property Advisors",
      initials: "PE",
      phone: "+91 6364003399",
      email: "pe@perealtors.com",
    },
    loanAvailability: "Yes",
    marketedBy: "PE Realtors",
    serviceChargesNote: "Service charges applicable",
  },
]

export function getPropertyBySlug(slug: string) {
  return demoProperties.find((property) => property.slug === slug)
}

