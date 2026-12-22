import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { pages } from "#site/content"
import { Article } from "@/components/operations/article"

type Props = { params: Promise<{ slug: string[] }> }

async function findPage(params: Props["params"]) {
  const slug = (await params).slug.join("/")
  return pages.find((page) => page.slugAsParams === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await findPage(params)
  if (!page) return {}
  return { title: page.title, description: page.description, robots: { index: false } }
}

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slugAsParams.split("/") }))
}

export default async function DocumentPage({ params }: Props) {
  const page = await findPage(params)
  if (!page) notFound()
  return <Article {...page} back={{ href: "/", label: "Home" }} />
}
