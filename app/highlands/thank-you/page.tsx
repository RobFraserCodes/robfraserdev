import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Thanks for booking",
  robots: { index: false },
}

export default function ThankYouPage() {
  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <h1>Thanks — you’re booked in.</h1>
      <p>Check your email for the calendar invite. If you need to change the time, reply to your confirmation message.</p>
      <p>Before we speak, you can jot down which admin tasks or training take up most of your team’s time.</p>
      <Link className="ops-button" href="/">Back to the homepage</Link>
    </main>
  )
}
