import { NextResponse } from 'next/server'

export const revalidate = 604800 // Cache for 1 week (7 days)

/**
 * Google Rating API - Returns hardcoded values for Make My Shelters
 * Business: Make My Shelters
 * Rating: 5.0 stars
 * Reviews: 21 Google reviews
 */
export async function GET() {
  // Hardcoded values for Make My Shelters
  const rating = 5.0
  const reviewCount = 21
  const businessName = 'Make My Shelters'

  return NextResponse.json({
    rating,
    reviewCount,
    businessName,
    cached: true,
    source: 'hardcoded',
  })
}

