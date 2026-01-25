import { Metadata } from "next"
import { ReactNode } from "react"

export const metadata: Metadata = {
    title: "Premium Properties for Sale & Rent | PE Realtors",
    description: "Explore our curated collection of premium properties in Bangalore. From residential homes to commercial spaces, find the perfect match for your needs.",
    alternates: {
        canonical: "/properties",
    },
}

export default function PropertiesLayout({ children }: { children: ReactNode }) {
    return <>{children}</>
}
