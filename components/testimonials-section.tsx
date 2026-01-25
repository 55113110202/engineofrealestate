"use client";
import React from "react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "framer-motion";
import { getGoogleRating, formatReviewCount, type GoogleRating } from "@/lib/google-rating";

const testimonials = [
  {
    text: "Working with PE-Realtors was an absolute pleasure from start to finish. Their professionalism and dedication made the entire process of selling my property smooth and stress-free. A special thanks to Mr. Swamy, who was not only extremely helpful but also highly knowledgeable about every aspect of the real estate process.",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
    name: "Vinoth Thiyagarajan",
    role: "Property Seller",
  },
  {
    text: "PE Realtors provided excellent service and guidance throughout my property search. The team is professional, transparent, and truly cares about the client's needs. They made the process smooth and stress-free, and I'm very happy with the outcome.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    name: "Gagan R",
    role: "Property Buyer",
  },
  {
    text: "PE Realtors are great in professionalism and dedication. We are so grateful to our relatives who introduced us to Mr Swamy of PE Realtors. Swamy's expertise and trustworthy nature made finding a tenant a breeze. His dependable and reliable service made the process smooth and stress-free.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    name: "Padma Chandar",
    role: "Property Owner",
  },
  {
    text: "Mr. Swamy of PE-Realtors, made it possible for us to purchase our flat with the least amount of stress as possible. He demonstrated professionalism rarely found in the real-estate industry. He was punctual, prompt in communication with deep and thorough knowledge of necessary documentation and real estate processes.",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    name: "Ramachandra K",
    role: "Home Buyer",
  },
  {
    text: "A very friendly, understanding and a considerate realty firm, I have ever come across. They have indepth knowledge of their trade. They are very honest and sincere in their approach and are out to help the customer in a an efficient manner. It's an highly customer centric firm offering the best of service.",
    image: "https://randomuser.me/api/portraits/men/25.jpg",
    name: "Narayanan Cs",
    role: "Satisfied Customer",
  },
  {
    text: "When you approach PE realtors, you can expect a very professional and systematic approach. The clients too are equally good natured people. Cost of service is very economical as well. Mr.Swami was with us at each and every step throughout the process and ensured he explained all the procedures.",
    image: "https://randomuser.me/api/portraits/men/37.jpg",
    name: "vinay s",
    role: "Property Deal Client",
  },
  {
    text: "PE-Realtors, Thank you so much for helping us in getting the e-khatha. The way of communication, the process followed was really good. Without any hurdles we got our document on-time. Keep up the good work. Hoping to take other required service in future.",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    name: "shiva prasad",
    role: "Documentation Client",
  },
  {
    text: "Had a wonderful experience with Mr.Swami! He is honest, professional, and truly understands the local real estate market. Helped me find the perfect home within my budget. Highly recommended for anyone looking to buy, sell or rent property.",
    image: "https://randomuser.me/api/portraits/men/29.jpg",
    name: "Noorul Islam Siddique",
    role: "Home Buyer",
  },
  {
    text: "Very professional and highly efficient! Mr Swamy and his team do an excellent job with Property Management. I had a seamless service with PE Realtors. With their help, I have tied up with some excellent tenants for my property. The timeline to find the tenants was just a couple of days.",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    name: "Tulasydas",
    role: "Property Owner",
  },
  {
    text: "Mr Swamy and Mrs.Nirmala both are very much professional in what they do. Both have a systematic approach in this field where it can get messy sometimes. Kudos to both you guys for making our work simple, quicker and at a reasonable cost.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    name: "Vinay B.M",
    role: "Real Estate Client",
  },
  {
    text: "Mr. Swami's collaboration, co-ordination, co-operation & guidance was very mind-blowing. He is very genuine, honest guy. His services are comprehensive and cover every single task right from showing the flat to negotiating the price to after-sale service.",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
    name: "Ramesh Gurav",
    role: "Property Buyer",
  },
  {
    text: "I have been lucky to have engaged the services of PE-Realtors for renting out my house. Mr. Swamy and his team are very professional, sincere and honest people, which is not so common these days. They are also very hard working and found excellent tenants quickly.",
    image: "https://randomuser.me/api/portraits/men/55.jpg",
    name: "K. V. Shenoy",
    role: "Property Owner",
  },
  {
    text: "Swami is just an excellent person, calm and composed professional and highly focused and committed to his role. He is highly reliable and working with him was just as easy as with any member of a family. Thanks a lot Swami for everything!",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
    name: "MD ABBAS Arshad",
    role: "Real Estate Client",
  },
  {
    text: "The broker (Swamy) was very polite and very professional. The brokerage is one of the lowest in the vicinity. Highly recommendable for anyone looking for honest and efficient real estate services.",
    image: "https://randomuser.me/api/portraits/men/35.jpg",
    name: "Vineet Jain",
    role: "Property Client",
  },
  {
    text: "Had an wonderful experience when I bought an apartment through PE-Realtors. Swamy is an wonderful person and a thorough professional. He understands the pulse of the customer and caters the right kind of service. For anything and everything in real estate he has been the first person to reach out for me.",
    image: "https://randomuser.me/api/portraits/men/40.jpg",
    name: "Sathish Madappa",
    role: "Home Buyer",
  },
];

const firstColumn = testimonials.slice(0, 5);
const secondColumn = testimonials.slice(5, 10);
const thirdColumn = testimonials.slice(10, 15);

export function TestimonialsSection() {
  const googleReviewUrl = "https://www.google.com/search?q=perealtors&rlz=1C1ONGR_enIN1155IN1155&oq=perealtors&gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgYIARBFGDwyEQgCEC4YChgLGK8BGMcBGIAEMgoIAxAAGIAEGKIEMgoIBBAAGIAEGKIEMgYIBRBFGDwyBggGEEUYPDIGCAcQRRg80gEIMjk5MGowajeoAgCwAgA&sourceid=chrome&ie=UTF-8"
  const [googleRatingData, setGoogleRatingData] = React.useState<GoogleRating>({ rating: 4.8, reviewCount: 195 })

  React.useEffect(() => {
    getGoogleRating().then((data) => {
      console.log('Google rating data fetched:', data)
      setGoogleRatingData(data)
    }).catch((error) => {
      console.error('Error fetching Google rating in testimonials:', error)
    })
  }, [])
  
  return (
    <section id="testimonials" className="bg-gray-50 pt-6 pb-6 md:pt-8 md:pb-8 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-12 md:mb-16"
        >
          <div className="flex justify-center mb-6">
            <span className='inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-light uppercase tracking-wider' style={{ borderColor: '#D89E28', color: '#D89E28' }}>
              Testimonials
            </span>
          </div>
          
          {/* Google Review Badge */}
          <a
            href={googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 mb-6 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:border-[#D89E28] group"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-2xl font-semibold text-[#D89E28]">{googleRatingData.rating}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#D89E28]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <span className="text-xs text-gray-600">{formatReviewCount(googleRatingData.reviewCount)}+ Google Reviews</span>
            </div>
            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#D89E28] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#2d2d2d] leading-tight mb-4 text-center">
            What Our<br />
            <span className="italic">Customers Say</span>
          </h2>
          <div className="w-24 md:w-32 h-1 bg-[#D89E28] mb-6" style={{ transform: 'skewX(-15deg)' }} />
          <p className="text-base text-gray-600 leading-relaxed text-center">
            Hear testimonials from happy homeowners, renters, and property owners who experienced seamless and professional service with PE-Realtors.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={25} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={30} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={28} />
        </div>
      </div>
    </section>
  );
}
