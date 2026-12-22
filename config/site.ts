import { SiteConfig, NavItem } from "@/types"
import { Icons } from "@/components/icons"

export const siteConfig: SiteConfig = {
  name: "Rob Fraser — Digital operations consultancy, Inverness",
  description:
    "Practical software and automation that help Highland tourism and hospitality businesses save time, train staff and simplify operations. Free 30-minute business efficiency review.",
  url: "https://www.robfraser.dev",
  ogImage: "https://www.robfraser.dev/og-image.jpg",
  links: {
    twitter: "https://twitter.com/robfrasercodes",
    github: "https://github.com/robfrasercodes",
  },
}

export const navigation = [
  { title: "Solutions", href: "/#solutions" },
  { title: "About", href: "/about" },
  { title: "Highlands", href: "/highlands" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
]

export const socialLinks = {
  social: [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/robfraserdev/',
      icon: Icons.instagram,
    },
    {
      name: 'X',
      href: 'https://twitter.com/robfrasercodes',
      icon: Icons.twitter,

    },
    {
      name: 'GitHub',
      href: 'https://github.com/RobFraserCodes/',
      icon: Icons.gitHub,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/robfrasercodes/',
      icon: Icons.linkedIn,
    },
    {
      name: 'Medium',
      href: 'https://robfraserdev.medium.com/',
      icon: Icons.medium,
    }
  ],
}