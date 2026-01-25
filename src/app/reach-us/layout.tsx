import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reach Us | PE Realtors Bengaluru",
  description:
    "Contact PE Realtors for certified property listings, legal, management, and consultation services in Bengaluru.",
  openGraph: {
    title: "Reach Us | PE Realtors Bengaluru",
    description:
      "Get in touch with PE Realtors for property listing, search, and services in Bengaluru.",
    url: "https://www.perealtors.com/reach-us",
    type: "website",
  },
}

export default function ReachUsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}




