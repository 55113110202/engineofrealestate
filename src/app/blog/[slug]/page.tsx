import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import DOMPurify from "isomorphic-dompurify"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { fetchSanity, fetchSanityParams } from "@/lib/sanity"
import type { BlogPost, PortableTextBlock } from "@/types/blog"

type Params = Promise<{ slug: string }>

function formatDate(input?: string) {
  if (!input) return undefined
  try {
    return new Intl.DateTimeFormat("en-IN", { dateStyle: "long" }).format(new Date(input))
  } catch (error) {
    return input
  }
}

function renderPortableText(blocks?: PortableTextBlock[]) {
  if (!blocks || blocks.length === 0) {
    return null
  }

  return blocks.map((block) => {
    if (block._type !== "block" || !block.children) {
      return null
    }

    const text = block.children.map((child) => child.text).join("")

    switch (block.style) {
      case "h2":
        return (
          <h2 key={block._key} className="mt-8 text-2xl font-light text-[#2d2d2d]">
            {text}
          </h2>
        )
      case "h3":
        return (
          <h3 key={block._key} className="mt-6 text-xl font-light text-[#2d2d2d]">
            {text}
          </h3>
        )
      case "blockquote":
        return (
          <blockquote
            key={block._key}
            className="mt-6 border-l-4 border-[#D89E28] bg-[#f8f8f8] px-4 py-3 text-[#444] italic"
          >
            {text}
          </blockquote>
        )
      default:
        return (
          <p key={block._key} className="mt-4 text-base leading-relaxed text-gray-700">
            {text}
          </p>
        )
    }
  })
}

async function getPost(slug: string) {
  const safeSlug = slug.replace(/"/g, '\\"')
  const query = `*[_type=="post" && slug.current=="${safeSlug}"][0]{title,excerpt,"cover":coverImage.asset->url,keyTakeaways,content,conclusion,faqblog[]{question,answer},services[]->{title,"slug":slug.current},verticals[]->{title,"slug":slug.current},publishedAt}`
  const result = await fetchSanity<BlogPost | null>(query, { revalidate: 3600 })
  return result ?? undefined
}

export async function generateStaticParams() {
  const slugs = await fetchSanityParams<{ slug: string }[]>(`*[_type=="post" && defined(slug.current)]{"slug":slug.current}`)
  return slugs?.map((post) => ({ slug: post.slug })) ?? []
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    return {
      title: "Blog | PE Realtors",
    }
  }

  const description = post.excerpt ?? post.conclusion ?? undefined

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      images: post.cover ? [{ url: post.cover }] : undefined,
    },
  }
}

export default async function BlogDetailPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white text-[#2d2d2d]">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden text-white px-4 sm:px-6 lg:px-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(216,158,40,0.12),_transparent_60%)]" aria-hidden />

        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
          <div className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        </div>

        <div className="relative max-w-6xl mx-auto pt-28 pb-20">
          <div className="flex flex-col gap-6 items-start text-left">
            <div className="inline-flex items-center gap-2 sm:gap-3 rounded-full bg-white/5 border border-white/10 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#d6a642] animate-pulse" />
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.1em] text-white/80">
                PE Insights • {formatDate(post.publishedAt) ?? "Blog"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-[1.1] text-balance text-white max-w-4xl">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
                {post.excerpt}
              </p>
            )}
          </div>
        </div>
      </section>

      <main className="relative">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

          {/* Cover Image */}
          {post.cover && (
            <div className="relative w-full aspect-video overflow-hidden rounded-2xl shadow-sm bg-neutral-100">
              <img
                src={post.cover}
                alt={post.title}
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
              />
            </div>
          )}

          {/* Key Takeaways - Styled as a premium card */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <section className="bg-neutral-50 rounded-3xl p-8 border border-neutral-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#d6a642]/5 rounded-bl-full -mr-8 -mt-8" />
              <h2 className="text-xl font-light text-[#2d2d2d] mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-[#d6a642]" />
                Key Takeaways
              </h2>
              <div className="grid gap-4">
                {post.keyTakeaways.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#d6a642]/10 text-[#d6a642] text-xs flex items-center justify-center mt-0.5 group-hover:bg-[#d6a642] group-hover:text-white transition-colors">
                      {index + 1}
                    </span>
                    <div className="text-neutral-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(item) }} />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Main Content */}
          <section className="prose prose-lg prose-slate max-w-none prose-headings:font-light prose-headings:text-[#2d2d2d] prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-[#d6a642] prose-blockquote:border-[#d6a642] prose-blockquote:bg-neutral-50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic">
            {renderPortableText(post.content)}
          </section>

          {/* Conclusion */}
          {post.conclusion && (
            <section className="bg-[#2d2d2d] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(216,158,40,0.2),_transparent_60%)]" />
              <h2 className="text-2xl font-light mb-4 relative z-10">In Conclusion</h2>
              <p className="text-white/80 leading-relaxed relative z-10 text-lg font-light">
                {post.conclusion}
              </p>
            </section>
          )}

          {/* FAQs */}
          {post.faqblog && post.faqblog.length > 0 && (
            <section className="space-y-8 pt-8 border-t border-neutral-200">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#d6a642] font-semibold">Common Questions</span>
                <h2 className="text-3xl font-light text-[#2d2d2d]">Frequently Asked Questions</h2>
              </div>

              <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm">
                <Accordion type="single" collapsible className="w-full">
                  {post.faqblog.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`faq-${index}`}
                      className="border-b border-neutral-100 last:border-0"
                    >
                      <AccordionTrigger className="px-6 py-5 text-left hover:no-underline group">
                        <span className="text-base font-light text-[#2d2d2d] group-hover:text-[#d6a642] transition-colors">
                          {faq.question}
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6 text-neutral-600 leading-relaxed bg-neutral-50/50">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}

          {/* Related Tags */}
          {(post.services?.length || post.verticals?.length) && (
            <section className="pt-8 border-t border-neutral-200">
              <h2 className="text-sm font-light uppercase tracking-[0.2em] text-neutral-500 mb-6">
                Related Topics
              </h2>
              <div className="flex flex-wrap gap-3">
                {post.services?.map((service) => (
                  <Link
                    key={`service-${service.slug ?? service.title}`}
                    href={service.slug === "property-management" ? "/services/property-management" : "#"}
                  >
                    <Badge className="bg-white border border-neutral-200 text-neutral-600 hover:border-[#d6a642] hover:text-[#d6a642] px-4 py-2 text-sm font-light transition-colors cursor-pointer">
                      {service.title}
                    </Badge>
                  </Link>
                ))}
                {post.verticals?.map((vertical) => (
                  <Badge key={`vertical-${vertical.slug ?? vertical.title}`} className="bg-white border border-neutral-200 text-neutral-600 px-4 py-2 text-sm font-light">
                    {vertical.title}
                  </Badge>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <Footer />
    </div>
  )
}

