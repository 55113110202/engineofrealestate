"use client"

import { useState, useEffect } from "react"

export function LegalServicesDiagram() {
  const services = [
    {
      title: "Document Drafting & Reviewing",
      description: "Expert drafting for sale, lease, rent, gift, and partition deeds. Includes Wills, GPAs, NOCs, and legal notices."
    },
    {
      title: "Dispute Resolution & Litigation",
      description: "Handling negotiations, mediation, and court proceedings for boundary disputes, title claims, breach of contract, and tenant conflicts."
    },
    {
      title: "Legal Opinion & Due Diligence",
      description: "Comprehensive Title searches, ownership verification, Encumbrance Certificate (EC) checks, and legal risk identification."
    },
    {
      title: "Property Document Health",
      description: "\"Keep it up to date.\" Guidance on must-have document checklists and periodic reviews to protect property titles."
    },
    {
      title: "Sub-Registrar Office Services",
      description: "Facilitating registry of documents, representation, EC services, certified copy retrieval, and Guidance Value/Circle Rate checks."
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [services.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length)
  }

  return (
    <div className="w-full max-w-[95vw] mx-auto py-2 sm:py-4 md:py-6 rounded-xl sm:rounded-2xl overflow-hidden relative">
      {/* Background gradient matching hero section */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2d2d2d] via-[#33333a] to-[#44444E] rounded-xl sm:rounded-2xl" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(216,158,40,0.12),_transparent_60%)] rounded-xl sm:rounded-2xl" aria-hidden="true" />

      <div className="relative z-10">
        {/* Laptop SVG */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full scale-[1.2] md:scale-100">
            <svg 
              viewBox="0 0 800 600" 
              className="w-full max-w-6xl h-auto"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Laptop Base */}
              <rect x="100" y="400" width="600" height="40" rx="8" fill="#2d2d2d"/>
              <rect x="120" y="420" width="560" height="15" rx="4" fill="#1a1a1a"/>
              
              {/* Laptop Screen */}
              <rect x="150" y="100" width="500" height="320" rx="12" fill="#2d2d2d" stroke="#1a1a1a" strokeWidth="3"/>
              <rect x="160" y="110" width="480" height="300" rx="8" fill="#ffffff"/>
              
              {/* Screen Content Area */}
              <foreignObject x="160" y="110" width="480" height="300">
                <div 
                  className="w-full h-full bg-white p-8 flex flex-col justify-center items-center"
                >
                  <div className="w-full h-full flex flex-col justify-center items-center text-center px-8">
                    {/* Law SVG Icons - Gavel and Document */}
                    <div className="mb-6 flex items-center justify-center gap-4">
                      {/* Gavel Icon */}
                      <svg 
                        className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24" 
                        fill="#000000" 
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M21.9,11.553l-3-6a.846.846,0,0,0-.164-.225A.987.987,0,0,0,18,5H13V3a1,1,0,0,0-2,0V5H6a.987.987,0,0,0-.731.328.846.846,0,0,0-.164.225l-3,6a.982.982,0,0,0-.1.447H2a4,4,0,0,0,8,0H9.99a.982.982,0,0,0-.1-.447L7.618,7H11V20H6a1,1,0,0,0,0,2H18a1,1,0,0,0,0-2H13V7h3.382l-2.277,4.553a.982.982,0,0,0-.1.447H14a4,4,0,0,0,8,0h-.01A.982.982,0,0,0,21.9,11.553ZM7.882,12H4.118L6,8.236Zm8.236,0L18,8.236,19.882,12Z"/>
                      </svg>
                      {/* Writing/Document Icon */}
                      <svg 
                        className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24" 
                        fill="#000000" 
                        viewBox="0 0 512 512"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M424.536,163.485V20.91c0-11.548-9.362-20.91-20.91-20.91H38.252
                          c-11.548,0-20.91,9.362-20.91,20.91V491.09c0,11.548,9.362,20.91,20.91,20.91h365.376c11.548,0,20.91-9.362,20.91-20.91V310.596
                          l53.555-53.555l0.001-0.001C518.334,216.794,479.33,149.347,424.536,163.485z M102.38,78.367H339.5
                          c11.548,0,20.911,9.362,20.911,20.911s-9.362,20.91-20.911,20.91H102.38c-11.548,0-20.91-9.362-20.91-20.91
                          S90.832,78.367,102.38,78.367z M102.38,150.054h181.403c11.548,0,20.91,9.362,20.91,20.91s-9.362,20.911-20.91,20.911H102.38
                          c-11.548,0-20.91-9.362-20.91-20.911S90.832,150.054,102.38,150.054z M102.38,221.74h181.403c11.548,0,20.91,9.362,20.91,20.91
                          s-9.362,20.91-20.91,20.91H102.38c-11.548,0-20.91-9.362-20.91-20.91S90.832,221.74,102.38,221.74z M102.38,335.248
                          c-11.548,0-20.91-9.362-20.91-20.91s9.362-20.91,20.91-20.91h88.002c11.548,0,20.91,9.362,20.91,20.91s-9.362,20.91-20.91,20.91
                          H102.38z M260.873,449.051l-36.379,7.103c-14.57,2.842-27.368-10.002-24.529-24.529l7.103-36.377
                          c1.069-5.479,7.823-7.54,11.77-3.592l45.629,45.629C268.413,441.228,266.351,447.982,260.873,449.051z M448.521,227.468
                          c-34.937,34.937-130.979,130.978-162.281,162.279l-19.875-19.875c7.224-7.224,148.19-148.191,162.272-162.272
                          C441.763,194.491,461.689,214.3,448.521,227.468z"/>
                      </svg>
                    </div>
                    <h3 className="text-[1.425rem] md:text-[1.425rem] lg:text-[1.3359375rem] font-light text-[#334155] mb-4">
                      {services[currentIndex].title}
                    </h3>
                    <p className="text-[1rem] md:text-[0.95rem] lg:text-[0.8005625rem] text-[#64748b] leading-relaxed max-w-xl">
                      {services[currentIndex].description}
                    </p>
                  </div>
                </div>
              </foreignObject>
              
              {/* Screen Bezel */}
              <rect x="150" y="100" width="500" height="20" rx="12" fill="#1a1a1a"/>
              <circle cx="400" cy="110" r="4" fill="#3a3a3a"/>
            </svg>
          </div>
        </div>


      </div>
    </div>
  )
}

