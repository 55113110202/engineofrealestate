"use client";
import { PhoneCall } from "lucide-react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I Sell/Rent my properties quickly for a better price?",
    answer: "Each property is unique in nature which requires a thoughtful marketing strategy to find the right customer for the right price. Focused marketing efforts needed to maximize the market reach along with an intensive follow-up and follow through with the right prospects enables reduction in the turnaround time for property sale or rent. PE-Realtors provide a customized solution to Sell/Rent the property [New or old] through \"Priority Marketing Services\"."
  },
  {
    question: "How do I know my property's current Market Price?",
    answer: "Property market price depends on various factors such as property location, unique selling propositions, property title, location advantage and future growth. Guidance value defined by the local authority can be a reference point to assess the fair market value of the property. PE-Realtors provide property valuation and market assessment services."
  },
  {
    question: "How do I know if my property document is complete and up to date?",
    answer: "Property documentation should be up to date for any property. It is always a best practice to check the list of documents regularly and meet any latest Government/local authority's requirements. PE-Realtors provide \"Property Document Verification\" service to check the title flow and provide \"Legal Opinion\" if needed."
  },
  {
    question: "Who can assist in my property related legal services?",
    answer: "The title of the property and the documentation plays a vital role in deciding the value of the property. Legal assistance with title scrutiny and proper documentation is a must. A lawyer is the best person to guide and correct the documentation. Always keep your property documents updated. PE-Realtors have a legal team who can assist in the same."
  },
  {
    question: "What should I do post property registration?",
    answer: "From a legal point of view, property registration [Sale deed Registration] is only a partial completion of title transfer. There are various other processes for to be completed post registration and to comply with the local authority's requirements. It includes Khatha creation / transfer, change in the property tax system, change in electricity connection etc. The set of activities post registration varies from property to property. PE-Realtors provides end-to-end service to the customers post registration."
  }
];

function FAQSection() {
  return (
    <section className="relative w-full pt-6 pb-6 md:pt-8 md:pb-8 overflow-hidden bg-white">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '10%', left: '10%', animationDuration: '8s' }} />
        <div className="absolute w-96 h-96 rounded-full opacity-10 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #C28E23 0%, transparent 70%)', bottom: '10%', right: '10%', animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute w-64 h-64 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #D89E28 0%, transparent 70%)', top: '50%', right: '20%', animationDuration: '12s', animationDelay: '4s' }} />
        <div className="absolute w-80 h-80 rounded-full opacity-8 blur-3xl animate-pulse"
          style={{ background: 'radial-gradient(circle, #F4D03F 0%, transparent 70%)', top: '70%', left: '30%', animationDuration: '14s', animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header - Centered */}
        <div className="mb-12 md:mb-16 flex flex-col items-center text-center">
          <div className="mb-6">
            <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
              FAQ
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#2d2d2d] leading-tight mb-4">
            Frequently<br/>
            <span className="italic">Asked Questions</span>
          </h2>
          
          <div className="w-24 md:w-32 h-1 bg-[#D89E28] mb-6" style={{ transform: 'skewX(-15deg)' }} />
          
          <p className="text-base text-gray-600 leading-relaxed max-w-lg">
            Questions about property pricing, market trend, property documents and property related services
          </p>
        </div>

        {/* Accordion - Full Width */}
        <div className="max-w-3xl mx-auto">
          <div
            className="bg-white backdrop-blur-sm border-2 border-gray-200 p-6 md:p-8"
            style={{ 
              boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.1)'
            }}
          >
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`faq-${index}`}
                  className="border-l-4 border-[#D89E28] bg-white backdrop-blur-sm overflow-hidden"
                  style={{
                    boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.05)'
                  }}
                >
                  <AccordionTrigger 
                    className="px-6 py-5 text-left text-black hover:no-underline group"
                  >
                    <span className="text-sm font-light text-black group-hover:text-[#D89E28] transition-colors flex-1">
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 text-sm text-black/70 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA Button - Centered */}
          <div className="mt-8 flex justify-center">
            <Link
              href="/reach-us"
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-[#D89E28] text-white text-xs md:text-sm uppercase tracking-wider rounded-lg transition-colors group"
            >
              <span>Any questions? Reach out</span>
              <PhoneCall className="w-3 h-3 md:w-4 md:h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export { FAQSection };
