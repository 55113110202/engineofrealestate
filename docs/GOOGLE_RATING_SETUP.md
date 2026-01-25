# Google Rating Dynamic Setup

This document explains how to set up dynamic Google ratings fetching using Google Places API.

## Environment Variables

Add these environment variables to your `.env.local` file (for local development) and your deployment platform (Vercel, etc.):

```env
GOOGLE_PLACES_API_KEY=your_api_key_here
GOOGLE_PLACE_ID=ChIJ63r1fDg-rjsRGaKI0S67rhg
```

### Getting Your Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Places API**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Places API"
   - Click "Enable"
4. Create credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy your API key
5. (Optional) Restrict the API key to Places API only for security

### Place ID

The Place ID is already configured in the API route (`src/app/api/google-rating/route.ts`) but can also be set via environment variable `GOOGLE_PLACE_ID`.

To find your Place ID:
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your business
3. Click on your business listing
4. The Place ID is in the URL or use the [Place ID Finder tool](https://developers.google.com/maps/documentation/places/web-service/place-id)

## How It Works

1. **API Route** (`/api/google-rating`):
   - Fetches rating and review count from Google Places API
   - Caches response for 1 hour (3600 seconds)
   - Falls back to default values (4.8, 195) if API fails

2. **Utility Functions** (`src/lib/google-rating.ts`):
   - `getGoogleRating()`: Fetches rating data (server or client-side)
   - `formatReviewCount()`: Formats review count for display (e.g., "1.9K")

3. **Components Updated**:
   - Home page (`src/app/page.tsx`)
   - About Us page (`src/app/about-us/page.tsx`)
   - Reach Us page (`src/app/reach-us/page.tsx`)
   - Testimonials section (`components/testimonials-section.tsx`)
   - Layout JSON-LD schema (`src/app/layout.tsx`)
   - Property page JSON-LD schema (`src/app/properties/[slug]/page.tsx`)

## Caching

- API responses are cached for 1 hour to minimize API calls
- Next.js automatic revalidation ensures fresh data
- Client-side components cache data in memory

## Error Handling

If the Google Places API fails or is unavailable:
- The system falls back to default values (rating: 4.8, reviewCount: 195)
- Errors are logged to console for debugging
- The site continues to function normally

## Testing

To test the implementation:

1. Ensure environment variables are set
2. Visit any page with Google ratings displayed
3. Check browser console for any errors
4. Verify ratings are displayed correctly
5. Check Network tab to see API calls to `/api/google-rating`

## API Costs

Google Places API has usage costs. The Details endpoint used here costs:
- First 100,000 requests/month: Free
- Additional requests: Varies by region

With 1-hour caching, this should result in minimal API calls even with high traffic.

