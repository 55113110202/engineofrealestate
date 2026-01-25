import React from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle, CardDescription, CardHeader, CardFooter } from '@/components/ui/card'

type BlogCard = {
  img: string
  alt: string
  title: string
  description: string
  blogLink: string
}[]

const Blog = ({ blogCards }: { blogCards: BlogCard }) => {
  return (
    <section className='pt-6 pb-6 md:pt-8 md:pb-8' style={{ backgroundColor: '#F9FAFB' }}>
      <div className='max-w-7xl mx-auto px-4 md:px-8'>
        {/* Header */}
        <div className='mb-12 md:mb-16 flex flex-col items-center'>
          <div className='flex justify-center mb-6'>
            <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
              Real Estate Insights
            </span>
          </div>
          <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#2d2d2d] leading-tight mb-4 text-center'>
            Stay Informed with<br />
            <span className='italic'>Expert Knowledge</span>
          </h2>
          <div className='w-24 md:w-32 h-1 bg-[#D89E28] mb-6' style={{ transform: 'skewX(-15deg)' }} />
          <p className='text-base text-gray-600 leading-relaxed text-center max-w-lg'>
            Discover property trends, legal insights, and investment strategies to make informed real estate decisions.
          </p>
        </div>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          {blogCards.map((item, index) => (
            <Card className='pt-0 shadow-none max-lg:last:col-span-full flex flex-col' key={index}>
              <CardContent className='px-0'>
                <img src={item.img} alt={item.alt} className='aspect-video h-60 w-full rounded-t-xl object-contain bg-neutral-100' />
              </CardContent>
              <CardHeader className='mb-2 gap-3'>
                <CardTitle className='text-xl'>
                  <a href={item.blogLink}>{item.title}</a>
                </CardTitle>
                <CardDescription className='text-base'>{item.description}</CardDescription>
              </CardHeader>
              <CardFooter className='mt-auto'>
                <Button 
                  className='group rounded-lg text-base shadow-sm has-[>svg]:px-6 bg-[#D89E28] hover:bg-[#C28E23] text-white transition-colors'
                  size='lg' 
                  asChild
                >
                  <a href={item.blogLink}>
                    Read More
                    <ArrowRightIcon className='transition-transform duration-200 group-hover:translate-x-0.5' />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog

