import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Demos } from "@/components/operations/demos"
import { solutions } from "@/content/data/operations"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const solution = solutions.find((item) => item.slug === slug)
  if (!solution) return {}
  return { title: `${solution.name} demo`, alternates: { canonical: `/demos/${slug}` }, robots: { index: false } }
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params
  const solution = solutions.find((item) => item.slug === slug)
  if (!solution) notFound()

  return (
    <main id="main-content">
      <div className="ops-wrap ops-inner">
        <h1>{solution.name} demo</h1>
        <p>{solution.description}</p>
        <Link className="ops-button" href="/#review">Book a free review</Link>
      </div>
      <Demos initial={solution.tab} standalone />
    </main>
  )
}
