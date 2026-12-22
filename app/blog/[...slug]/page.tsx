import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { authors, posts } from "#site/content"
import { Article } from "@/components/operations/article"

type Props = { params: Promise<{ slug: string[] }> }
const published = posts.filter((post) => post.published)

async function findPost(params: Props["params"]) {
  const slug = (await params).slug.join("/")
  return published.find((post) => post.slugAsParams === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: post.slug },
    openGraph: { type: "article", title: post.title, description: post.description, url: post.slug, images: [post.image] },
  }
}

export function generateStaticParams() {
  return published.map((post) => ({ slug: post.slugAsParams.split("/") }))
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params)
  if (!post) notFound()
  const byline = post.authors.map((name) => authors.find((author) => author.slug === `/authors/${name}`)?.title ?? name).join(", ")
  return <Article {...post} byline={byline} back={{ href: "/blog", label: "All articles" }} />
}
