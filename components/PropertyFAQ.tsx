'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface PropertyFAQProps {
  category: string
  propertyType: string
  location: string
}

export default function PropertyFAQ({ category, propertyType, location }: PropertyFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  // Generate dynamic FAQs based on property details
  const faqs: FAQItem[] = [
    {
      question: `What is the price of this ${propertyType} in ${location}?`,
      answer: `The price details are mentioned above. For the latest pricing and any negotiation possibilities, please contact our property advisors directly.`,
    },
    {
      question: `Is this ${category} property ready to move in?`,
      answer: `Property availability and possession details are mentioned in the specifications. Contact us for the exact move-in timeline and any pending work.`,
    },
    {
      question: `What documents are required to buy/rent this property?`,
      answer: `Standard documents include Aadhar card, PAN card, address proof, and income proof. For sale transactions, additional legal documents will be verified by our team.`,
    },
    {
      question: `Are home loans available for this property?`,
      answer: `Yes, this property is eligible for home loans from major banks. Our team can assist you with loan processing and documentation.`,
    },
    {
      question: `Can I schedule a site visit?`,
      answer: `Absolutely! Contact our property advisors using the details provided above to schedule a convenient time for a property visit.`,
    },
    {
      question: `What are the nearby amenities and connectivity?`,
      answer: `The property location details and nearby landmarks are mentioned above. The area offers good connectivity to schools, hospitals, markets, and public transport.`,
    },
  ]

  // JSON-LD for FAQ
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <section className="bg-white py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-light text-[#2d2d2d] mb-8">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="font-medium text-[#2d2d2d]">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-[#D89E28] transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-700 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
