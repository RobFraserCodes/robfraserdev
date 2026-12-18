import { getPostmarkClient } from "@/lib/postmark"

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
  const res = await request.json()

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
      ReplyTo: typeof res.email === "string" ? res.email : undefined,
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
