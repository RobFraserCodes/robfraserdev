import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { solutions } from "@/content/data/operations"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const solution = solutions.find((item) => item.slug === slug)
  if (!solution) return {}
  return { title: solution.name, description: solution.description, alternates: { canonical: `/solutions/${slug}` }, robots: { index: false } }
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params
  const solution = solutions.find((item) => item.slug === slug)
  if (!solution) notFound()

  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <p className="ops-kicker">{solution.purpose}</p>
      <h1>{solution.name}</h1>
      <p className="ops-price">From <strong>{solution.price}</strong></p>
      <p>{solution.description}</p>
      <ul className="ops-dash">{solution.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      <div className="ops-actions">
        <Link className="ops-button" href="/#review">Book a free review</Link>
        <Link className="ops-text-link" href={`/demos/${slug}`}>Try the demo →</Link>
      </div>
    </main>
  )
}
