// Google Analytics event tracking utility

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

// Track custom events
export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number
) => {
  if (!GA_MEASUREMENT_ID) return
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    })
  }
}

// Track page views manually (if needed)
export const trackPageView = (url: string) => {
  if (!GA_MEASUREMENT_ID) return
  if (typeof window !== 'undefined' && (window as any).gtag) {
    ;(window as any).gtag('config', GA_MEASUREMENT_ID, {
      page_path: url,
    })
  }
}

// Common event tracking functions
export const analytics = {
  // Property related events
  trackPropertyView: (propertyId: string, propertyName: string) => {
    trackEvent('view_property', 'Property', propertyName)
  },
  
  trackPropertyContact: (propertyId: string) => {
    trackEvent('contact_property', 'Property', propertyId)
  },
  
  // Service related events
  trackServiceClick: (serviceName: string) => {
    trackEvent('click_service', 'Service', serviceName)
  },
  
  // Form submissions
  trackFormSubmit: (formName: string) => {
    trackEvent('submit_form', 'Form', formName)
  },
  
  // Button clicks
  trackButtonClick: (buttonName: string, location?: string) => {
    trackEvent('click_button', 'Button', `${buttonName}${location ? ` - ${location}` : ''}`)
  },
  
  // Video plays
  trackVideoPlay: (videoId: string) => {
    trackEvent('play_video', 'Video', videoId)
  },
}

