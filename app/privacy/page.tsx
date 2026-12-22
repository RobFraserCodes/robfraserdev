import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy",
  robots: { index: false },
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <h1>Privacy</h1>
      <p>The full privacy notice is being prepared. The review form sends your name, email, business and any message you include to Rob Fraser so he can respond to your request.</p>
      <p>For questions about your details, email <a className="ops-text-link" href="mailto:hi@robfraser.dev">hi@robfraser.dev</a>.</p>
    </main>
  )
}
