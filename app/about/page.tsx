import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Rob Fraser",
  description: "Inverness-based digital operations consultant with a background in education, training, software development and UX design.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <main id="main-content" className="ops-band ops-muted">
      <div className="ops-wrap ops-about">
        <figure>
          <Image src="/images/robfraser.png" width={967} height={960} sizes="(max-width: 767px) 270px, 300px" alt="Rob Fraser" />
          <figcaption>Rob Fraser · Inverness</figcaption>
        </figure>
        <div>
          <p className="ops-kicker">About</p>
          <h1>Hello, I’m Rob.</h1>
          <p>I spent around twenty years in education and training before moving into software development and UX design. I bring both to every project, building systems that work for the people who use them on a busy shift.</p>
          <p>I’m based in Inverness and work directly with Highland businesses, on site or online. I agree a fixed quote before work begins and train your team as part of the project.</p>
          <div className="ops-actions">
            <Link className="ops-button" href="/#review">Book a free review</Link>
            <Link className="ops-text-link" href="/guides">See my earlier design work</Link>
            <a className="ops-text-link" href="/rob-fraser-cv.pdf">Read my CV (PDF)</a>
          </div>
        </div>
      </div>
    </main>
  )
}
