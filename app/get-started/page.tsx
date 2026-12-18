import type { Metadata } from "next"
import { CheckIcon } from "@heroicons/react/20/solid"
import ContactForm from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Book an Ops & Onboarding Audit",
  description:
    "Tell me about your tourism or hospitality business and the workflows that slow you down. Fixed-price audit, £495, credited against any build.",
}

const prompts = [
  "What kind of business you run, and roughly how many staff (including seasonal)",
  "How you currently train new starters",
  "Which tools you use for bookings, rotas and email",
  "The one admin job you'd most like to never do again",
]

export default function GetStarted() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-36 lg:px-8">
      <div className="grid gap-16 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="m-0 text-sm font-semibold uppercase tracking-wide text-primary">Get started</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">Book an Ops &amp; Onboarding Audit</h1>
          <p>
            £495 fixed, credited in full against any build. Tell me a little about your business and
            I&apos;ll reply within one working day to arrange a time.
          </p>
          <p className="text-base font-semibold text-foreground">Helpful to include:</p>
          <ul className="space-y-3 p-0">
            {prompts.map((p) => (
              <li key={p} className="flex gap-3 text-base text-muted-foreground">
                <CheckIcon className="mt-1 h-5 w-5 flex-none text-primary" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <ContactForm enquiryType="Ops & Onboarding Audit" messageLabel="About your business" />
        </div>
      </div>
    </main>
  )
}
