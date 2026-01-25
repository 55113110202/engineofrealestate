'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim?.() || undefined
const GOOGLE_ADS_ID = 'AW-17814915029'
const CONVERSION_ID = 'AW-17814915029/FlMeCIGKydMbENWP6K5C'

export function GoogleAnalyticsPageView() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) {
      console.warn('GA_MEASUREMENT_ID not found:', GA_MEASUREMENT_ID)
      return
    }

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    
    // Wait for gtag to be available
    const checkGtag = () => {
      if (typeof window !== 'undefined' && (window as any).gtag) {
        console.log('Tracking page view:', url)
        ;(window as any).gtag('event', 'page_view', {
          page_path: url,
          page_title: document.title,
        })
      } else {
        // Retry if gtag not ready yet
        setTimeout(checkGtag, 100)
      }
    }
    
    checkGtag()
  }, [pathname, searchParams])

  return null
}

export function gtagReportConversion(url?: string, value: number = 1.0): boolean {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    const callback = () => {
      if (typeof url !== 'undefined') {
        window.location.href = url
      }
    }
    
    ;(window as any).gtag('event', 'conversion', {
      'send_to': CONVERSION_ID,
      'value': value,
      'currency': 'INR',
      'event_callback': callback
    })
    
    return false
  }
  return true
}

export function trackGoogleAdsConversion(value: number = 1.0) {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('event', 'conversion', {
      'send_to': CONVERSION_ID,
      'value': value,
      'currency': 'INR'
    })
  }
}
