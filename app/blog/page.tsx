import type { Metadata } from "next"
import Link from "next/link"
import { posts } from "#site/content"
import { compareDesc } from "date-fns"
import { formatDate } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical articles on seasonal staff training, guest enquiries and automation.",
  alternates: { canonical: "/blog" },
}

export default function BlogPage() {
  const published = posts.filter((post) => post.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))

  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <h1>Guides for tourism &amp; hospitality teams</h1>
      <p>Practical articles on onboarding seasonal staff, handling guest enquiries and automating the admin that slows small teams down.</p>
      <div className="ops-listing ops-grid">
        {published.map(({ slug, date, title, description }) => (
          <article key={slug}>
            <time className="ops-note" dateTime={date}>{formatDate(date)}</time>
            <h3><Link href={slug}>{title}</Link></h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
