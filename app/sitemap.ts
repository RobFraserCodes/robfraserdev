import type { MetadataRoute } from "next"
import { posts, guides } from "#site/content"
import { siteConfig } from "@/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/about", "/blog", "/guides"].map((path) => ({ url: new URL(path, siteConfig.url).href })),
    ...[...posts, ...guides].filter(({ published }) => published).map(({ slug }) => ({ url: new URL(slug, siteConfig.url).href })),
  ]
}
