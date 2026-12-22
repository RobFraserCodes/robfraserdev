import Link from "next/link"
import { MapPin } from "lucide-react"

const nav = [
  ["Solutions", "/#solutions"],
  ["See it working", "/#demo"],
  ["Industries", "/#industries"],
  ["How it works", "/#process"],
  ["About", "/#about"],
]

export function Header() {
  return (
    <>
      <a className="ops-skip" href="#main-content">Skip to content</a>
      <section className="ops-utility" aria-label="Location and contact">
        <div className="ops-wrap">
          <span><MapPin size={14} aria-hidden />Based in Inverness · Personal support across the Highlands</span>
          <a href="mailto:hi@robfraser.dev">hi@robfraser.dev</a>
        </div>
      </section>
      <header className="ops-header">
        <div className="ops-wrap">
          <Link className="ops-brand" href="/">
            <span className="ops-monogram" aria-hidden>RF</span>
            <span><strong>Rob Fraser</strong><small>Digital operations · Inverness</small></span>
          </Link>
          <nav aria-label="Main navigation">
            {nav.map(([title, href]) => <Link key={href} href={href}>{title}</Link>)}
          </nav>
          <Link className="ops-button" href="/#review">Book a free review</Link>
        </div>
      </header>
    </>
  )
}

export function Footer() {
  return (
    <footer className="ops-footer">
      <div className="ops-wrap">
        <p><strong>Rob Fraser</strong> · Digital operations · Inverness, Scotland</p>
        <nav aria-label="Footer navigation">
          <Link href="/#solutions">Solutions</Link>
          <Link href="/#process">How it works</Link>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/privacy">Privacy</Link>
          <a href="https://www.linkedin.com/in/robfrasercodes/">LinkedIn</a>
        </nav>
      </div>
    </footer>
  )
}
