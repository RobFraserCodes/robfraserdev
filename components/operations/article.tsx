import Image from "next/image"
import Link from "next/link"
import { Mdx } from "@/components/mdx-components"
import { formatDate } from "@/lib/utils"
import "@/styles/mdx.css"

type ArticleProps = {
  title: string
  description?: string
  body: string
  image?: string
  date?: string
  byline?: string
  back: { href: string; label: string }
}

export function Article({ title, description, body, image, date, byline, back }: ArticleProps) {
  return (
    <main id="main-content" className="ops-wrap ops-inner ops-article">
      <article>
        <Link className="ops-text-link" href={back.href}>← {back.label}</Link>
        <h1>{title}</h1>
        {description && <p className="ops-intro">{description}</p>}
        {(byline || date) && (
          <p className="ops-note ops-byline">
            {byline}{byline && date && " · "}{date && <time dateTime={date}>{formatDate(date)}</time>}
          </p>
        )}
        {image && <Image className="ops-article-image" src={image} alt="" width={840} height={480} sizes="(max-width: 930px) 90vw, 840px" />}
        <Mdx code={body} />
      </article>
    </main>
  )
}
