import { MetadataRoute } from 'next'
import { createServerClient, DATABASE_ID, COLLECTIONS, Query } from '@/lib/appwrite'

// Revalidate sitemap every 12 hours (43200 seconds) to pick up new/deleted properties
// Also regenerates when sitemap.xml is requested after cache expires
export const revalidate = 43200

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.perealtors.com'

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/properties`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/list-property`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/reach-us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Service Pages
    {
      url: `${baseUrl}/services/property-consultation`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/legal-services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/property-management`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/property-sourcing`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/property-marketing`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services/nri-services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  try {
    const { databases } = createServerClient()
    const propertyEntries: MetadataRoute.Sitemap = []
    const limit = 100
    let offset = 0

    // Paginate through approved/live/listed properties
    while (true) {
      const res = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.PROPERTY_LISTINGS,
        [
          Query.equal('listing_status', 'listed'),
          Query.equal('approval_status', 'approved'),
          Query.equal('live_status', 'live'),
          Query.limit(limit),
          Query.offset(offset),
        ]
      )

      if (!res.documents.length) break

      for (const doc of res.documents) {
        let slug = doc.slug || doc.$id
        let lastModified = doc.$updatedAt || doc.$createdAt

        // Fetch SEO doc to get authoritative slug + timestamps
        try {
          const seoDoc = await databases.getDocument(
            DATABASE_ID,
            COLLECTIONS.PROPERTY_SEO,
            doc.$id
          )
          if (seoDoc?.slug) slug = seoDoc.slug
          lastModified = seoDoc?.$updatedAt || lastModified
          // meta_title/meta_description/meta_keywords exist in SEO doc if needed later
        } catch (e) {
          // ignore missing SEO doc
        }

        const lastModDate = lastModified ? new Date(lastModified) : new Date()
        const isFresh = Date.now() - lastModDate.getTime() < 7 * 24 * 60 * 60 * 1000 // last 7 days
        const changeFrequency = isFresh ? 'daily' : 'weekly'
        const priority = isFresh ? 0.9 : 0.8

        propertyEntries.push({
          url: `${baseUrl}/properties/${slug}`,
          lastModified: lastModDate,
          changeFrequency,
          priority,
        })
      }

      if (res.documents.length < limit) break
      offset += limit
    }

    return [...staticPages, ...propertyEntries]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    return [...staticPages]
  }
}
