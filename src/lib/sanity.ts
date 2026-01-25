const SANITY_PROJECT_ID = "58k90elx"
const SANITY_DATASET = "production"
const SANITY_API_VERSION = "2021-10-21"

const BASE_URL = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`

type SanityResponse<T> = {
  result: T
}

export async function fetchSanity<T>(query: string, options: { revalidate?: number } = {}) {
  const url = `${BASE_URL}?query=${encodeURIComponent(query)}`

  const response = await fetch(url, {
    next: options.revalidate !== undefined ? { revalidate: options.revalidate } : undefined,
    cache: options.revalidate === 0 ? "no-store" : undefined,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Sanity data: ${response.status} ${response.statusText}`)
  }

  const data = (await response.json()) as SanityResponse<T>
  return data.result
}

export async function fetchSanityParams<T>(query: string) {
  return fetchSanity<T>(query, { revalidate: 3600 })
}

