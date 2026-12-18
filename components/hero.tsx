import Link from "next/link"
import Image from "next/image"
import { CheckIcon } from "@heroicons/react/20/solid"
import { buttonVariants } from "./ui/button"
import { BOOKING_URL } from "@/content/data/offers"

const outcomes = [
  "New seasonal staff trained on their phones, not by your best people",
  "Guest enquiries sorted and drafted for you to approve",
  "Bookings, rotas and checklists finally talking to each other",
]

export default function Hero() {
  return (
    <div className="relative isolate overflow-hidden bg-background">
      <svg
        className="absolute inset-x-0 top-0 -z-10 h-[64rem] w-full stroke-foreground/10 [mask-image:radial-gradient(32rem_32rem_at_center,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="hero-grid" width={200} height={200} x="50%" y={-1} patternUnits="userSpaceOnUse">
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#hero-grid)" />
      </svg>
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-36 sm:pb-32 lg:flex lg:items-center lg:gap-x-16 lg:px-8 lg:pt-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:flex-auto">
          <p className="m-0 text-sm font-semibold uppercase tracking-wide text-primary">
            Highland tourism &amp; hospitality · Based in Inverness
          </p>
          <h1 className="mt-4">Train seasonal staff faster. Spend less time on admin.</h1>
          <p className="text-lg leading-8 text-muted-foreground">
            I&apos;m Rob Fraser. I build <strong>staff onboarding portals</strong>,{" "}
            <strong>AI-assisted enquiry handling</strong> and <strong>simple internal tools</strong>{" "}
            for tour operators, hotels, holiday-let managers and visitor attractions. I come from
            training and quality assurance, so the systems I build are ones people actually use.
          </p>
          <ul className="mt-8 space-y-3 p-0">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-x-3 text-base text-foreground">
                <CheckIcon className="mt-1 h-5 w-5 flex-none text-primary" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "default", size: "lg" })}
            >
              Book a free intro call
            </a>
            <Link href="/#services" className={buttonVariants({ variant: "ghost", size: "lg" })}>
              See services &amp; prices <span aria-hidden="true">&nbsp;→</span>
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-sm flex-none lg:mt-0">
          <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-foreground/10">
            <Image
              src="/images/robfraser.png"
              alt="Rob Fraser"
              width={480}
              height={480}
              priority
              className="aspect-square w-full object-cover"
            />
          </div>
          <p className="text-center text-sm">Rob Fraser, developer &amp; trainer, Inverness</p>
        </div>
      </div>
    </div>
  )
}
