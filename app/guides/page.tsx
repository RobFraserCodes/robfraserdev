import Link from "next/link"
import Image from "next/image"
import { guides as allGuides } from "#site/content"
import { compareDesc } from "date-fns"
import { formatDate } from "@/lib/utils"

export const metadata = {
  title: "Earlier design work",
  description:
    "Earlier UX and mobile app design projects by Rob Fraser.",
}

export default function PortfolioPage() {
  const guides = allGuides
    .filter((guide) => guide.published)
    .sort((a, b) => {
      return compareDesc(new Date(a.date), new Date(b.date))
    })

  return (
    <div className="py-32 container max-w-7xl">
      <h1 className="text-3xl sm:text-4xl">Earlier design work</h1>
      <p className="mb-12">
        Personal and early-career UX and mobile app design projects, kept here for reference.
      </p>
      {guides?.length ? (
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="py-16 group relative rounded-lg border p-6 shadow-md transition-shadow hover:shadow-lg"
            >
              {guide.featured && (
                <span className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-medium">
                  Featured
                </span>
              )}
              <div className="flex flex-col items-center space-y-4">
                <div className="space-y-2">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    width={500}
                    height={500}
                    className="rounded-lg"
                  />
                  <h2 className="text-xl font-medium tracking-tight">
                    {guide.title}
                  </h2>
                  {guide.description && (
                    <p className="text-muted-foreground">{guide.description}</p>
                  )}
                </div>
                {guide.date && (
                  <p className="text-sm text-muted-foreground">
                    {formatDate(guide.date)}
                  </p>
                )}
              </div>
              <Link href={guide.slug} className="absolute inset-0">
                <span className="sr-only">View</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p>No portfolio published.</p>
      )}
    </div>
  )
}
