import { fetchSanity } from '@/lib/sanity'
import type { BlogCard } from '@/types/blog'
import { NextResponse } from 'next/server'

export const revalidate = 3600

export async function GET() {
  try {
    const query = `*[_type=="post"]|order(publishedAt desc)[0...3]{title,"slug":slug.current,excerpt,"cover":coverImage.asset->url,publishedAt}`
    const posts = await fetchSanity<BlogCard[]>(query, { revalidate })
    return NextResponse.json(posts ?? [])
  } catch (error) {
    console.error('Failed to fetch blog posts:', error)
    return NextResponse.json([], { status: 500 })
  }
}

