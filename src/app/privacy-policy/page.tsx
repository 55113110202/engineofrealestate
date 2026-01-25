import { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
    title: 'Privacy Policy | PE Realtors',
    description: 'Privacy Policy outlining how PE Realtors collects, uses, and protects your personal information.',
    alternates: {
        canonical: '/privacy-policy',
    },
}

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />
            <main className="flex-grow pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-6">
                    <h1 className="text-3xl md:text-4xl font-light text-[#2d2d2d] mb-8 font-instrument-serif">
                        Privacy Policy
                    </h1>

                    <div className="prose prose-lg max-w-none font-light text-gray-600">
                        <p className="mb-6">
                            At PE Realtors ("we", "us", "our"), we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">1. Information We Collect</h2>
                        <p className="mb-4">
                            We may collect the following types of information:
                        </p>
                        <ul className="list-disc pl-5 mb-4 space-y-2">
                            <li><strong>Personal Information:</strong> Name, email address, phone number, and mailing address when you knowingly provide it via contact forms, property inquiries, or service requests.</li>
                            <li><strong>Property Information:</strong> Details regarding properties you wish to list, sell, or rent.</li>
                            <li><strong>Usage Data:</strong> Information about your interaction with our website, such as IP address, browser type, and pages visited, collected via cookies and analytics tools.</li>
                        </ul>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">2. How We Use Your Information</h2>
                        <p className="mb-4">
                            We use the collected information to:
                        </p>
                        <ul className="list-disc pl-5 mb-4 space-y-2">
                            <li>Provide, maintain, and improve our services (Consultation, Management, Legal).</li>
                            <li>Process your inquiries and facilitate property transactions.</li>
                            <li>Communication with you regarding updates, offers, or services that may interest you.</li>
                            <li>Analyze website performance and user behavior to enhance user experience.</li>
                        </ul>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">3. Data Sharing and Disclosure</h2>
                        <p className="mb-4">
                            We do not sell your personal data to third parties. We may share your information with:
                        </p>
                        <ul className="list-disc pl-5 mb-4 space-y-2">
                            <li>Trusted service providers (e.g., legal experts, maintenance teams) only as necessary to fulfill your service requests.</li>
                            <li>Legal authorities if required by law or to protect our rights and safety.</li>
                        </ul>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">4. Data Security</h2>
                        <p className="mb-4">
                            We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">5. Your Rights</h2>
                        <p className="mb-4">
                            You have the right to access, correct, or request deletion of your personal data held by us. You may also opt-out of marketing communications at any time.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">6. Cookies</h2>
                        <p className="mb-4">
                            Our website uses cookies to improve functionality and analyze traffic. You can control cookie preferences through your browser settings.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">7. Updates to This Policy</h2>
                        <p className="mb-4">
                            We may update this Privacy Policy from time to time. The latest version will always be posted on this page.
                        </p>

                        <h2 className="text-xl font-medium text-[#2d2d2d] mt-8 mb-4">8. Contact Us</h2>
                        <p className="mb-4">
                            If you have any questions or concerns about our Privacy Policy, please contact us at <a href="mailto:pe@perealtors.com" className="text-[#D89E28] hover:underline">pe@perealtors.com</a>.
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
