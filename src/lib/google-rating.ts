/**
 * Utility functions for fetching Google Business ratings
 */

export interface GoogleRating {
  rating: number
  reviewCount: number
  cached?: boolean
  source?: 'google_places_api' | 'fallback'
  error?: string
}

let cachedRating: GoogleRating | null = null
let cacheTimestamp: number = 0
const CACHE_DURATION = 604800000 // 1 week in milliseconds (7 days * 24 hours * 60 minutes * 60 seconds * 1000)

/**
 * Fetch Google rating from the API route (server-side)
 * Uses client-side cache to avoid excessive API calls
 */
export async function getGoogleRating(): Promise<GoogleRating> {
  // Check client-side cache first (for client components)
  if (typeof window !== 'undefined') {
    const now = Date.now()
    if (cachedRating && cacheTimestamp && now - cacheTimestamp < CACHE_DURATION) {
      return { ...cachedRating, cached: true }
    }

    try {
      const response = await fetch('/api/google-rating')
      if (!response.ok) {
        throw new Error(`API returned ${response.status}`)
      }
      const data: GoogleRating = await response.json()
      cachedRating = data
      cacheTimestamp = now
      return data
    } catch (error) {
      console.error('Error fetching Google rating:', error)
      // Return fallback if cache exists, otherwise return default
      if (cachedRating) {
        return { ...cachedRating, cached: true }
      }
      return {
        rating: 4.8,
        reviewCount: 195,
        source: 'fallback',
      }
    }
  }

  // Server-side fetch
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const response = await fetch(`${baseUrl}/api/google-rating`, {
      next: { revalidate: 604800 }, // Cache for 1 week
    })

    if (!response.ok) {
      throw new Error(`API returned ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error fetching Google rating (server):', error)
    return {
      rating: 4.8,
      reviewCount: 195,
      source: 'fallback',
    }
  }
}

/**
 * Format review count for display
 * e.g., 195 -> "195", 1950 -> "1.9K", 19500 -> "19K"
 */
export function formatReviewCount(count: number): string {
  if (count < 1000) {
    return count.toString()
  } else if (count < 10000) {
    return `${(count / 1000).toFixed(1)}K`
  } else {
    return `${Math.floor(count / 1000)}K`
  }
}

