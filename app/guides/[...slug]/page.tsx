import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { guides } from "#site/content"
import { Article } from "@/components/operations/article"

type Props = { params: Promise<{ slug: string[] }> }

async function findGuide(params: Props["params"]) {
  const slug = (await params).slug.join("/")
  return guides.find((guide) => guide.slugAsParams === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = await findGuide(params)
  if (!guide) return {}
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: guide.slug },
    openGraph: { title: guide.title, description: guide.description, url: guide.slug, images: [guide.image] },
  }
}

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slugAsParams.split("/") }))
}

export default async function GuidePage({ params }: Props) {
  const guide = await findGuide(params)
  if (!guide) notFound()
  return <Article {...guide} back={{ href: "/guides", label: "Earlier design work" }} />
}
