import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Calculator } from "@/components/operations/calculator"
import { Demos } from "@/components/operations/demos"
import { ReviewForm } from "@/components/operations/review-form"
import { industries, problems, questions, solutions, steps, training } from "@/content/data/operations"

export const metadata: Metadata = { alternates: { canonical: "/" } }

function Editorial({ id, label, title, variant = "", children }: {
  id: string; label: string; title: string; variant?: string; children: React.ReactNode
}) {
  return (
    <section id={id} className={`ops-band ${variant}`} aria-labelledby={`${id}-heading`}>
      <div className="ops-wrap ops-editorial">
        <p className="ops-kicker">{label}</p>
        <div>
          <h2 id={`${id}-heading`}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  )
}

function TextGrid({ items, serif = false }: { items: string[][]; serif?: boolean }) {
  return (
    <div className={`ops-grid ops-text-grid ${serif ? "ops-serif-grid" : ""}`}>
      {items.map(([heading, copy]) => (
        <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>
      ))}
    </div>
  )
}

export default function Home() {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  }
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq).replace(/</g, "\\u003c") }} />
      <section className="ops-hero ops-wrap" aria-labelledby="hero-heading">
        <div>
          <p className="ops-kicker ops-hero-kicker">Digital operations for Highland businesses</p>
          <h1 id="hero-heading">Less admin.<br /><em>Better business.</em></h1>
          <p className="ops-hero-lead">I help Highland businesses save time, train their people and simplify the way they work through practical software and automation.</p>
          <div className="ops-actions">
            <a className="ops-button" href="#review">Book a free business efficiency review <span aria-hidden>→</span></a>
            <a className="ops-text-link" href="#solutions">Explore solutions</a>
          </div>
          <ul className="ops-promises">
            {["Free 30-minute review", "Fixed quotes before any work", "In person or online"].map((item) => <li key={item}><span aria-hidden>✓</span> {item}</li>)}
          </ul>
        </div>
        <figure className="ops-hero-visual">
          <div className="ops-photo-slot">Highland hospitality · Reception</div>
          <figcaption className="ops-progress-card">
            <div className="ops-progress-title"><strong>Induction progress</strong><small>This week</small></div>
            {training.slice(0, 3).map(({ name, role, percent, status }) => (
              <div className="ops-progress-row" key={name}>
                <span>{name} · {role}</span><progress aria-label={`${name}’s induction progress`} className={status === "Overdue" ? "ops-progress-overdue" : ""} value={percent} max={100} /><span>{percent}%</span>
              </div>
            ))}
            <small>Illustrative example · sample data</small>
          </figcaption>
        </figure>
      </section>
      <Editorial id="where-time-goes" label="01 — Where the time goes" title="Good businesses lose hours to the same few problems." variant="ops-alt">
        <TextGrid items={problems} />
      </Editorial>
      <Editorial id="solutions" label="02 — Solutions" title="Three ways to give your team time back.">
        <div className="ops-grid ops-solutions">
          {solutions.map(({ id, slug, name, purpose, price, description, features }) => (
            <article id={id} key={id}>
              <p className="ops-kicker">{purpose}</p>
              <h3><Link href={`/solutions/${slug}`}>{name}</Link></h3>
              <p className="ops-price">From <strong>{price}</strong></p>
              <p>{description}</p>
              <ul className="ops-dash">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </article>
          ))}
        </div>
        <aside className="ops-partnership" id="support">
          <p><strong>Ongoing partnership.</strong> Every solution can continue with support, maintenance and further development on a monthly plan — so your systems keep pace with the business.</p>
          <a className="ops-text-link" href="#review">Not sure which fits? Start with a review <span aria-hidden>→</span></a>
        </aside>
      </Editorial>
      <Demos />
      <Editorial id="calculator" label="04 — Your numbers" title="How much time could you free up?" variant="ops-calculator-band">
        <p className="ops-intro">Move the sliders to match your business. Every figure comes from you — including how much you think could realistically be saved.</p>
        <Calculator />
      </Editorial>
      <Editorial id="industries" label="05 — Who I work with" title="Built for Highland tourism and hospitality." variant="ops-alt">
        <TextGrid items={industries} serif />
      </Editorial>
      <Editorial id="process" label="06 — How it works" title="Four steps, agreed in advance.">
        <ol className="ops-steps">{steps.map(([title, copy], i) => <li key={title}><span aria-hidden>0{i + 1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol>
      </Editorial>
      <section id="about" className="ops-band ops-muted" aria-labelledby="about-heading">
        <div className="ops-wrap ops-about">
          <figure>
            <Image src="/images/robfraser.png" width={967} height={960} sizes="(max-width: 640px) 65vw, 300px" alt="Rob Fraser" />
            <figcaption>Rob Fraser · Inverness</figcaption>
          </figure>
          <div>
            <p className="ops-kicker">07 — About</p>
            <h2 id="about-heading">Hello, I’m Rob.</h2>
            <p>I spent around twenty years in education and training before moving into software development and UX design. That’s the combination I bring to every project: systems that work, and people who know how to use them.</p>
            <p>I’m based in Inverness and work directly with each client — on site across the Highlands or online. You’ll always speak to the person doing the work.</p>
            <dl className="ops-grid ops-bio">
              <div><dt>Background</dt><dd>~20 years in education &amp; training</dd></div>
              <div><dt>Skills</dt><dd>Software development &amp; UX design</dd></div>
              <div><dt>Location</dt><dd>Inverness, Highlands</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <Editorial id="questions" label="08 — Questions" title="Common questions.">
        <div className="ops-faq">
          {questions.map(([question, answer], i) => (
            <details key={question} name="common-questions" open={i === 0}>
              <summary>{question}<span aria-hidden /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Editorial>
      <section className="ops-band ops-dark" id="review" aria-labelledby="review-heading">
        <div className="ops-wrap ops-review">
          <div>
            <p className="ops-kicker">Free business efficiency review</p>
            <h2 id="review-heading">Find out where your time is going.</h2>
            <p className="ops-review-lead">In 30 minutes we’ll look at where your business is losing time, which processes could be improved, and whether a digital solution would be commercially worthwhile. No obligation, and no jargon.</p>
            <ul className="ops-dash">
              <li>In person in Inverness, or by video call</li>
              <li>A straight answer, even if it’s “you don’t need this yet”</li>
              <li>Prefer email? <a href="mailto:hi@robfraser.dev">hi@robfraser.dev</a></li>
            </ul>
          </div>
          <ReviewForm />
        </div>
      </section>
    </main>
  )
}
