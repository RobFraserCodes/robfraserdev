import type { Metadata } from "next"
import { Fraunces, Instrument_Sans } from "next/font/google"
import { Footer, Header } from "@/components/operations/shell"
import { Toaster } from "@/components/ui/toaster"
import { siteConfig } from "@/config/site"
import "./globals.css"

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"], axes: ["opsz"] })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.name, template: "%s | Rob Fraser" },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Rob Fraser · Digital operations",
    title: siteConfig.name,
    description: siteConfig.description,
  },
}

const service = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Rob Fraser",
  description: siteConfig.description,
  email: "hi@robfraser.dev",
  url: siteConfig.url,
  areaServed: "Highlands of Scotland",
  address: { "@type": "PostalAddress", addressLocality: "Inverness", addressRegion: "Scotland", addressCountry: "GB" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${sans.variable} ${serif.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Toaster />
      </body>
    </html>
  )
}
