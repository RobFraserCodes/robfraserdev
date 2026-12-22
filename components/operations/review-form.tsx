"use client"

import { type FormEvent, useRef, useState } from "react"
import Link from "next/link"

const fields = [
  { name: "name", label: "Your name", maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email", maxLength: 200, autoComplete: "email" },
  { name: "business", label: "Business", maxLength: 150, autoComplete: "organization" },
] as const

const failure = "Something went wrong sending your request. Please email hi@robfraser.dev and I’ll pick it up from there."

export function ReviewForm() {
  const [pending, setPending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const focusTarget = useRef<HTMLDivElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const values = Object.fromEntries(new FormData(event.currentTarget))
    setPending(true)
    setError("")
    setErrors({})

    try {
      const response = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await response.json()
      if (response.ok && data.ok) {
        setSent(true)
      } else {
        setError(data.error ?? failure)
        setErrors(data.errors ?? {})
      }
    } catch {
      setError(failure)
    } finally {
      setPending(false)
      requestAnimationFrame(() => focusTarget.current?.focus())
    }
  }

  if (sent) {
    return (
      <div className="ops-form" ref={focusTarget} tabIndex={-1} role="status">
        <h3>Thanks — your request is in.</h3>
        <p>I’ll be in touch to arrange a time. If it’s urgent, email <a href="mailto:hi@robfraser.dev">hi@robfraser.dev</a>.</p>
      </div>
    )
  }

  return (
    <form className="ops-form" aria-label="Request a free review" onSubmit={submit} noValidate>
      {error && <div className="ops-form-error" ref={focusTarget} tabIndex={-1} role="alert">{error}</div>}
      {fields.map(({ name, label, maxLength, autoComplete }) => (
        <div key={name}>
          <label htmlFor={`review-${name}`}>{label}</label>
          <input id={`review-${name}`} name={name} type={name === "email" ? "email" : "text"} required maxLength={maxLength} autoComplete={autoComplete}
            aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] && `error-${name}`} />
          {errors[name] && <p className="ops-form-error" id={`error-${name}`}>{errors[name][0]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="review-message">What takes up too much time? <span>(optional)</span></label>
        <textarea id="review-message" name="message" rows={3} maxLength={2000}
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message && "error-message"} />
        {errors.message && <p className="ops-form-error" id="error-message">{errors.message[0]}</p>}
      </div>
      <div hidden><label htmlFor="review-website">Website</label><input id="review-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <button className="ops-button" type="submit" disabled={pending}>{pending ? "Sending your request…" : "Book my free review"}</button>
      <p className="ops-note">I’ll reply to arrange a time. <Link href="/privacy">Privacy</Link></p>
    </form>
  )
}
