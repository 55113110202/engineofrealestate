import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
    title: 'Terms and Conditions | PE Realtors',
    description: 'Terms and conditions governing the use of PE Realtors services and website.',
    alternates: {
        canonical: '/terms-and-conditions',
    },
}

export default function TermsAndConditions() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-grow pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-6">
                    <h1 className="text-3xl md:text-4xl font-light text-[#2d2d2d] mb-8 font-instrument-serif">
                        Terms and Conditions
                    </h1>

                    <div className="prose prose-lg max-w-none font-light text-gray-600">
                        <p className="mb-6">
                            Welcome to PE Realtors. These Terms and Conditions govern your use of our website (www.perealtors.com) and the services provided by PE Realtors. By accessing our website or engaging our services, you agree to be bound by these terms.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">1. Services</h2>
                        <p className="mb-4">
                            PE Realtors provides real estate consultancy, property management, legal verification, property sourcing, and marketing services. We act as facilitators and advisors in real estate transactions. While we strive to provide accurate and verified information, final due diligence rests with the buyer/tenant.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">2. Property Listings</h2>
                        <p className="mb-4">
                            All property information, including pricing, dimensions, and availability, is subject to change. "Certified Listings" indicates properties that have undergone our internal verification process at the time of listing; however, users are advised to verify details independently before entering into any transaction.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">3. User Obligations</h2>
                        <p className="mb-4">
                            You agree to provide accurate information when contacting us or listing a property. You shall not use our platform for any unlawful purpose or to post misleading information.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">4. Professional Fees & Brokerage</h2>
                        <p className="mb-4">
                            Our services (Consultation, Legal, Property Management) may attract professional fees or brokerage charges as per standard market practices or specific agreements signed with you. These fees are payable upon successful conclusion of the service or transaction.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">5. Limitation of Liability</h2>
                        <p className="mb-4">
                            PE Realtors shall not be liable for any direct, indirect, incidental, or consequential damages arising out of the use of our services or website. We are not responsible for the actions or omissions of third parties, including developers, owners, or other agents.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">6. Intellectual Property</h2>
                        <p className="mb-4">
                            All content on this website, including logos, text, and images, is the property of PE Realtors and protected by copyright laws. Unauthorized use is prohibited.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">7. Jurisdiction</h2>
                        <p className="mb-4">
                            These terms are governed by the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">8. Contact Us</h2>
                        <p className="mb-4">
                            If you have any questions regarding these Terms and Conditions, please contact us at <a href="mailto:pe@perealtors.com" className="text-[#D89E28] hover:underline">pe@perealtors.com</a>.
                        </p>

                        <p className="text-sm text-gray-400 mt-12">
                            Last Updated: December 2025
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
