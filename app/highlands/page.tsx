import { Metadata } from "next"
import Image from "next/image"
import { CheckIcon } from "@heroicons/react/20/solid"
import { CalendlyButton } from "@/components/highlands/calendly-button"
import { Card } from "@/components/ui/card"
import FAQSection from "@/components/faq-section"
import { problems, process } from "@/content/data/offers"

const title = "Ops & Onboarding Audit for Highland Tourism Businesses | £495 Fixed"
const description =
  "A fixed-price, half-day audit for Highland tour operators, hotels, holiday lets and attractions: map your bookings, enquiries and staff training, and get a prioritised plan of what to automate first."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_GB",
    url: "https://www.robfraser.dev/highlands",
    siteName: "Rob Fraser Dev",
  },
  twitter: { card: "summary_large_image", title, description, creator: "@robfrasercodes" },
  alternates: { canonical: "/highlands" },
}

const included = [
  "Half-day session, on site around Inverness or remote",
  "Map of how bookings, enquiries, rotas and staff training run today",
  "The 3–5 changes that would save the most time, in priority order",
  "Honest costs and options, including off-the-shelf tools where they fit",
  "Written plan you keep, whether or not we work together",
  "Fee credited in full against any build that follows",
]

export default function HighlandsLandingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Rob Fraser Dev",
    image: "https://www.robfraser.dev/images/robfraser.png",
    "@id": "https://www.robfraser.dev/highlands",
    url: "https://www.robfraser.dev/highlands",
    telephone: "+447727777494",
    email: "hi@robfraser.dev",
    priceRange: "£495–£9,000",
    areaServed: ["Highlands", "Scotland"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Inverness",
      addressRegion: "Scotland",
      addressCountry: "GB",
    },
    geo: { "@type": "GeoCoordinates", latitude: 57.4778, longitude: -4.2247 },
    sameAs: [
      "https://twitter.com/robfrasercodes",
      "https://github.com/robfrasercodes",
      "https://www.linkedin.com/in/robfrasercodes/",
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative overflow-hidden pb-20 pt-32 lg:pb-28 lg:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                Based in Inverness · Working across the Highlands
              </div>
              <h1>Get ready for next season, not just through it.</h1>
              <p className="text-xl">
                A fixed-price audit for Highland tourism and hospitality businesses. We look at how
                you train seasonal staff and handle bookings and enquiries, then agree what to fix
                first.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <CalendlyButton size="lg" className="h-auto px-8 py-5 text-lg">
                  Book a free intro call
                </CalendlyButton>
                <a
                  href="#audit"
                  className="inline-flex h-auto items-center justify-center rounded-md border px-8 py-5 text-lg font-medium hover:bg-muted"
                >
                  What&apos;s in the audit
                </a>
              </div>
            </div>
            <Card className="p-8 lg:p-10">
              <p className="m-0 text-sm font-semibold uppercase tracking-wide text-primary">
                Ops &amp; Onboarding Audit
              </p>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-5xl font-bold text-foreground">£495</span>
                <span className="text-muted-foreground">fixed · credited against any build</span>
              </div>
              <ul className="mt-6 space-y-3 p-0">
                {included.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground">
                    <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* Problems */}
        <section className="bg-muted/40 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="mb-12 text-center">Sound familiar?</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {problems.map((p) => (
                <Card key={p.title} className="p-6">
                  <h3 className="mt-0 text-lg sm:text-lg">{p.title}</h3>
                  <p className="text-base">{p.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Offer */}
        <section id="audit" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Card className="border-2 border-primary/20 p-8 shadow-lg lg:p-12">
              <div className="mb-8 text-center">
                <h2 className="normal-case">Ops &amp; Onboarding Audit</h2>
                <div className="mt-4 flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-primary">£495</span>
                  <span className="text-xl text-muted-foreground">fixed</span>
                </div>
              </div>
              <ul className="mb-8 space-y-3 p-0">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground">
                    <CheckIcon className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mb-8 rounded-lg bg-muted p-6">
                <h3 className="mt-0 text-lg sm:text-lg">What usually comes next</h3>
                <ul className="mt-4 space-y-2 p-0 text-foreground">
                  <li className="flex justify-between gap-4"><span>Staff onboarding portal</span><span className="font-semibold">from £4,000</span></li>
                  <li className="flex justify-between gap-4"><span>Ops automation sprint</span><span className="font-semibold">from £3,000</span></li>
                  <li className="flex justify-between gap-4"><span>Season care plan</span><span className="font-semibold">from £250/mo</span></li>
                </ul>
              </div>
              <div className="text-center">
                <CalendlyButton size="lg" className="h-auto w-full px-8 py-5 text-lg sm:w-auto">
                  Book a free intro call
                </CalendlyButton>
              </div>
            </Card>
          </div>
        </section>

        {/* Process */}
        <section className="bg-muted/40 py-20">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <h2 className="text-center">How it works</h2>
            <ol className="mt-12 grid list-none gap-6 p-0 md:grid-cols-4">
              {process.map((s) => (
                <li key={s.step} className="rounded-2xl border bg-background p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                    {s.step}
                  </div>
                  <h3 className="mt-0 text-xl sm:text-xl">{s.title}</h3>
                  <p className="text-base">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* About */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="order-2 md:order-1">
                <h2 className="normal-case">Local, and from a training background</h2>
                <p>
                  I&apos;m Rob, based near Inverness. Before building software I spent years in
                  education quality assurance, helping organisations get training and procedures
                  right. Now I build the tools that make that easy for small tourism teams.
                </p>
                <p className="text-base">
                  No outsourcing, no lock-in. You own the code, the data and the accounts.
                </p>
              </div>
              <div className="order-1 md:order-2">
                <Image
                  src="/images/robfraser.png"
                  alt="Rob Fraser"
                  width={480}
                  height={480}
                  className="aspect-square w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <FAQSection />

        {/* Final CTA */}
        <section className="bg-primary py-20 text-primary-foreground">
          <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
            <h2 className="normal-case text-primary-foreground">The quiet season is the time to fix things</h2>
            <p className="text-primary-foreground/80">
              Book a free intro call. If an audit isn&apos;t the right next step, I&apos;ll tell you.
            </p>
            <div className="mt-8">
              <CalendlyButton variant="outline" size="lg" className="h-auto px-8 py-5 text-lg text-foreground">
                Book a free intro call
              </CalendlyButton>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
