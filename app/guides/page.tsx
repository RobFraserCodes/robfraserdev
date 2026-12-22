import type { Metadata } from "next"
import Link from "next/link"
import { guides } from "#site/content"

export const metadata: Metadata = {
  title: "Earlier design work",
  description: "Earlier UX and mobile app design projects by Rob Fraser.",
  alternates: { canonical: "/guides" },
}

export default function PortfolioPage() {
  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <h1>Earlier design work</h1>
      <p>Personal and early-career UX and mobile app design projects.</p>
      <div className="ops-listing ops-grid">
        {guides.filter((guide) => guide.published).map(({ slug, title, description }) => (
          <article key={slug}>
            <h3><Link href={slug}>{title}</Link></h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
