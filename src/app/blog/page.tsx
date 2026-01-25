import Link from "next/link"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { fetchSanity } from "@/lib/sanity"
import type { BlogCard } from "@/types/blog"

export const revalidate = 3600

async function getPosts() {
  const query = `*[_type=="post"]|order(publishedAt desc){title,"slug":slug.current,excerpt,"cover":coverImage.asset->url,publishedAt}`
  const posts = await fetchSanity<BlogCard[]>(query, { revalidate })
  return posts ?? []
}

function formatDate(input?: string) {
  if (!input) return ""
  try {
    return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(input))
  } catch (error) {
    return input
  }
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="min-h-screen bg-[#3E3E47] text-white">
      <Header />

      <div className="relative overflow-hidden bg-gradient-to-br from-[#3E3E47] via-[#44444E] to-[#2d2d2d]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,158,40,0.12),_transparent_60%)]" aria-hidden />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="mb-4">
            <span className='inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-light w-fit whitespace-nowrap shrink-0 gap-1 uppercase' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
              Insights
            </span>
          </div>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-light leading-tight text-balance">
            Stories, insights, and updates from PE Realtors
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl">
            Explore the latest guidance, case studies, and strategies for navigating Bengaluru and Karnataka real estate with
            confidence.
          </p>
        </div>
      </div>

      <main className="bg-[#F7F7F7] py-16 text-[#2d2d2d]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <p className="text-center text-sm text-gray-600">Content coming soon. Please check back shortly.</p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group overflow-hidden rounded-2xl border border-white/60 bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  {post.cover ? (
                    <div className="relative h-48 w-full overflow-hidden bg-neutral-100">
                      <img
                        src={post.cover}
                        alt={post.title}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="h-48 w-full bg-[#3E3E47]" aria-hidden />
                  )}
                  <div className="flex h-full flex-col p-6">
                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-[0.3em] text-[#D89E28]/80">
                        {formatDate(post.publishedAt)}
                      </p>
                      <h2 className="text-xl font-light text-[#2d2d2d] line-clamp-2">{post.title}</h2>
                      {post.excerpt && (
                        <p className="text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>
                      )}
                    </div>
                    <div className="mt-6">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-sm font-light text-[#D89E28] hover:text-[#b87a1f]"
                      >
                        Read article
                        <span className="ml-2" aria-hidden>
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

