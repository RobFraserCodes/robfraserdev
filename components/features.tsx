import Link from "next/link"
import { CheckIcon } from "@heroicons/react/20/solid"
import { services, BOOKING_URL } from "@/content/data/offers"
import { buttonVariants } from "./ui/button"
import { cn } from "@/lib/utils"

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base text-primary">Services &amp; prices</h2>
          <h3>Start small. Fix the workflow that costs you most.</h3>
          <p>
            Every project starts with a fixed-price audit, so you know exactly what you&apos;re
            getting and what it costs before committing to a build.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl gap-8 lg:max-w-none lg:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.name}
              className={cn(
                "flex flex-col rounded-2xl border bg-background p-8",
                s.featured && "border-2 border-primary shadow-lg"
              )}
            >
              <div className="flex items-center gap-x-4">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-primary">
                  <s.icon className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <h4 className="text-xl font-semibold text-foreground">{s.name}</h4>
                {s.featured && (
                  <span className="ml-auto rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Start here
                  </span>
                )}
              </div>
              <p className="text-base leading-7">{s.description}</p>
              <div className="mt-auto pt-6">
                <span className="text-3xl font-bold text-foreground">{s.price}</span>
                <span className="ml-2 text-sm text-muted-foreground">{s.priceNote}</span>
                {s.featured && (
                  <div className="mt-4">
                    <Link href="/get-started" className={buttonVariants({ variant: "default" })}>
                      Book the audit <span aria-hidden="true">&nbsp;→</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Book a free intro call
          </a>
          <p className="m-0 flex items-center gap-2 text-sm">
            <CheckIcon className="h-4 w-4 text-primary" aria-hidden="true" />
            Fixed quotes before any build. Website rebuilds from £1,500 alongside a project.
          </p>
        </div>
      </div>
    </section>
  )
}
