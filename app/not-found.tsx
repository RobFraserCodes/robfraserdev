import Link from "next/link"

export default function NotFound() {
  return (
    <main id="main-content" className="ops-wrap ops-inner">
      <h1>Page not found</h1>
      <p>The page may have moved. You can find solutions and working demos on the homepage.</p>
      <Link className="ops-button" href="/">Back to the homepage</Link>
    </main>
  )
}
