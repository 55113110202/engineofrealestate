import { NextResponse } from 'next/server'

export const revalidate = 604800 // Cache for 1 week (7 days)

/**
 * Google Rating API - Returns business rating and review count
 * Values are configurable via environment variables
 */
export async function GET() {
  // Get values from environment variables with fallbacks
  const rating = parseFloat(process.env.GOOGLE_RATING || '5.0')
  const reviewCount = parseInt(process.env.GOOGLE_REVIEW_COUNT || '21', 10)
  const businessName = process.env.GOOGLE_BUSINESS_NAME || 'Make My Shelters'

  return NextResponse.json({
    rating,
    reviewCount,
    businessName,
    cached: true,
    source: 'environment',
  })
}

