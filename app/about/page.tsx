import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { stats } from "@/content/data/stats"
import ContactSection from "@/components/cta-contact"
import { buttonVariants } from "@/components/ui/button"
import { BOOKING_URL } from "@/content/data/offers"

export const metadata: Metadata = {
  title: "About Rob Fraser",
  description:
    "Inverness-based developer with a background in education quality assurance, building onboarding and automation tools for tourism and hospitality businesses.",
}

const principles = [
  {
    name: "Fix one workflow at a time",
    description:
      "Small, fixed-price pieces of work that pay for themselves, rather than a big project that takes a year to show value.",
  },
  {
    name: "Built for the people using it",
    description:
      "If your seasonal staff won't use it on their phone during a busy shift, it doesn't matter how clever it is.",
  },
  {
    name: "Honest advice",
    description:
      "If an off-the-shelf tool or a better spreadsheet would solve your problem, I'll tell you, and I won't charge you to build it.",
  },
  {
    name: "You own it",
    description:
      "Your code, your data and your accounts. Clear documentation so you're never locked in to me.",
  },
]

export default function AboutPage() {
  return (
    <main className="isolate">
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-36 lg:flex lg:items-center lg:gap-x-16 lg:px-8 lg:pt-40">
        <div className="max-w-2xl lg:flex-auto">
          <p className="m-0 text-sm font-semibold uppercase tracking-wide text-primary">About</p>
          <h1 className="mt-4">Developer, trainer, Highlander.</h1>
          <p>
            I&apos;m Rob Fraser. I live near Inverness and build software for small businesses,
            mostly in tourism and hospitality.
          </p>
          <p>
            Before I wrote code for a living, I spent years in education quality assurance and
            client liaison: helping organisations get their procedures, training and standards
            right, and checking they stuck. I also ran a CoderDojo club teaching young people to
            program, including a team whose code ran on the International Space Station through
            the European Space Agency&apos;s Astro Pi competition.
          </p>
          <p>
            Today I bring those two things together. I build staff onboarding portals, AI-assisted
            enquiry handling and simple internal tools, designed so that busy teams actually use
            them.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "default" })}
            >
              Book a free intro call
            </a>
            <Link href="/rob-fraser-cv.pdf" className={buttonVariants({ variant: "ghost" })}>
              Download my CV <span aria-hidden="true">&nbsp;→</span>
            </Link>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-sm flex-none lg:mt-0">
          <Image
            src="/images/robfraser.png"
            alt="Rob Fraser"
            width={480}
            height={480}
            priority
            className="aspect-square w-full rounded-2xl object-cover shadow-xl ring-1 ring-foreground/10"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <dl className="grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-y-3 rounded-2xl border p-6">
              <dt className="text-base leading-7 text-muted-foreground">{stat.label}</dt>
              <dd className="text-5xl font-semibold tracking-tight text-foreground">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base text-primary">How I work</h2>
          <h3>Principles</h3>
        </div>
        <dl className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.name}>
              <dt className="font-semibold text-foreground">{p.name}</dt>
              <dd className="mt-1 text-muted-foreground">{p.description}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-base">
          I also build my own products, including{" "}
          <Link href="https://www.fianais.co.uk" target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-4">
            Fianais
          </Link>
          , a learning platform.
        </p>
      </section>

      <ContactSection />
    </main>
  )
}
