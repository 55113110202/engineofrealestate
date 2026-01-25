'use client'

import { useEffect, useState } from 'react'
import type { BlogCard } from '@/types/blog'
import Blog from '@/components/shadcn-studio/blocks/blog-component-01/blog-component-01'

export function BlogSectionWrapper() {
  const [blogCardsToShow, setBlogCardsToShow] = useState<Array<{
    img: string
    alt: string
    title: string
    description: string
    blogLink: string
  }>>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getLatestPosts() {
      try {
        const response = await fetch('/api/blog')
        
        if (!response.ok) {
          setLoading(false)
          return
        }
        
        const posts: BlogCard[] = await response.json()
        
        if (posts && posts.length > 0) {
          const transformedPosts = posts.map((post) => ({
            img: post.cover || '/placeholder.jpg',
            alt: post.title,
            title: post.title,
            description: post.excerpt || '',
            blogLink: `/blog/${post.slug}`
          }))
          setBlogCardsToShow(transformedPosts)
        }
      } catch (error) {
        console.error('Failed to fetch blog posts:', error)
      } finally {
        setLoading(false)
      }
    }

    getLatestPosts()
  }, [])

  if (loading || blogCardsToShow.length === 0) {
    return (
      <section className='pt-6 pb-6 md:pt-8 md:pb-8' style={{ backgroundColor: '#F9FAFB' }}>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='mb-12 space-y-4 text-center sm:mb-16 lg:mb-24'>
            <div className='flex justify-center mb-4'>
              <span className='inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 gap-1 uppercase' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
                Real Estate Insights
              </span>
            </div>
            <h2 className='text-2xl font-medium md:text-3xl lg:text-4xl'>Stay Informed with Expert Knowledge</h2>
            <p className='text-muted-foreground text-xl'>
              Discover property trends, legal insights, and investment strategies to make informed real estate decisions.
            </p>
          </div>
          <div className='text-center py-12'>
            {loading ? <p className='text-gray-600'>Loading blog posts...</p> : <p className='text-gray-600'>No blog posts available.</p>}
          </div>
        </div>
      </section>
    )
  }

  return <Blog blogCards={blogCardsToShow} />
}

