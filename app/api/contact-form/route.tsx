import { z } from "zod"
import { getPostmarkClient } from "@/lib/postmark"

const schema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.email().max(200),
  business: z.string().max(200).optional(),
  phone: z.string().max(40).optional(),
  enquiryType: z.string().max(100).optional(),
  message: z.string().min(1).max(5000),
})

const escapeHtml = (value: unknown) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  })

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return json({ error: "Invalid form data" }, 400)
  const res = parsed.data

  const fields: [string, unknown][] = [
    ["First Name", res.firstName],
    ["Last Name", res.lastName],
    ["Business", res.business],
    ["Email", res.email],
    ["Phone", res.phone],
    ["Enquiry type", res.enquiryType],
    ["Message", res.message],
  ]

  try {
    await getPostmarkClient().sendEmail({
      From: "hi@robfraser.dev",
      To: "hi@robfraser.dev",
      ReplyTo: res.email,
      Subject: res.enquiryType
        ? `New ${escapeHtml(res.enquiryType)} enquiry`
        : "New Contact Form Submission",
      HtmlBody: fields
        .filter(([, v]) => v !== undefined && v !== "")
        .map(([k, v]) => `<p><strong>${k}:</strong> ${escapeHtml(v)}</p>`)
        .join("\n"),
    })
  } catch (error) {
    console.error("Failed to send email:", error)
    return json({ error: "Failed to send email" }, 500)
  }

  return json({ ok: true })
}
