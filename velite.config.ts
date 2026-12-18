import { defineCollection, defineConfig, s } from "velite"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"

// `path` is relative to ./content without extension, e.g. "blog/my-post".
// slug -> "/blog/my-post", slugAsParams -> "my-post" (matches the old Contentlayer fields).
const withSlugs = <T extends { path: string }>(data: T) => ({
  ...data,
  slug: `/${data.path}`,
  slugAsParams: data.path.split("/").slice(1).join("/"),
})

const pages = defineCollection({
  name: "Page",
  pattern: "pages/**/*.mdx",
  schema: s
    .object({
      title: s.string(),
      description: s.string().optional(),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(withSlugs),
})

const docs = defineCollection({
  name: "Doc",
  pattern: "docs/**/*.mdx",
  schema: s
    .object({
      title: s.string(),
      description: s.string().optional(),
      published: s.boolean().default(true),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(withSlugs),
})

const guides = defineCollection({
  name: "Guide",
  pattern: "guides/**/*.mdx",
  schema: s
    .object({
      title: s.string(),
      description: s.string().optional(),
      date: s.isodate(),
      image: s.string(),
      published: s.boolean().default(true),
      featured: s.boolean().default(false),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(withSlugs),
})

const posts = defineCollection({
  name: "Post",
  pattern: "blog/**/*.mdx",
  schema: s
    .object({
      title: s.string(),
      description: s.string().optional(),
      date: s.isodate(),
      published: s.boolean().default(true),
      image: s.string(),
      authors: s.array(s.string()),
      path: s.path(),
      body: s.mdx(),
    })
    .transform(withSlugs),
})

const authors = defineCollection({
  name: "Author",
  pattern: "authors/**/*.mdx",
  schema: s
    .object({
      title: s.string(),
      description: s.string().optional(),
      avatar: s.string(),
      twitter: s.string(),
      path: s.path(),
    })
    .transform(withSlugs),
})

export default defineConfig({
  root: "content",
  output: {
    data: ".velite",
    assets: "public/static",
    base: "/static/",
    name: "[name]-[hash:6].[ext]",
    clean: true,
  },
  collections: { pages, docs, guides, posts, authors },
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, { theme: "github-dark" }],
      [
        rehypeAutolinkHeadings,
        {
          properties: {
            className: ["subheading-anchor"],
            ariaLabel: "Link to section",
          },
        },
      ],
    ],
  },
})
