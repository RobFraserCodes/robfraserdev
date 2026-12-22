import { z } from "zod"
import { sendEmail } from "@/lib/email"

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().max(200).pipe(z.email("Please enter a valid email address.")),
  business: z.string().trim().min(1, "Please tell me your business name.").max(150, "Use 150 characters or fewer."),
  message: z.string().trim().max(2000, "Use 2,000 characters or fewer."),
  website: z.string(),
})

const limits = new Map<string, { count: number; expires: number }>()
const hour = 60 * 60 * 1000

export async function POST(request: Request) {
  const input = await request.json().catch(() => null)
  if (typeof input?.website === "string" && input.website) return Response.json({ ok: true })

  const result = schema.safeParse(input)
  if (!result.success) {
    return Response.json({ errors: z.flattenError(result.error).fieldErrors, error: "Check the form and try again." }, { status: 400 })
  }

  const now = Date.now()
  for (const [key, limit] of limits) {
    if (limit.expires <= now) limits.delete(key)
  }
  const address = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown"
  const limit = limits.get(address) ?? { count: 0, expires: now + hour }
  if (limit.count >= 5) {
    return Response.json({ error: "Too many requests. Try again later or email hi@robfraser.dev." }, { status: 429 })
  }

  const { name, email, business, message } = result.data
  limit.count += 1
  limits.set(address, limit)

  try {
    await sendEmail({
      replyTo: email,
      subject: "Free business efficiency review request",
      text: [`Name: ${name}`, `Email: ${email}`, `Business: ${business}`, message && `What takes up too much time?\n${message}`].filter(Boolean).join("\n\n"),
    })
  } catch (error) {
    limit.count -= 1
    console.error("Failed to send review request:", error)
    return Response.json({ error: "Something went wrong sending your request. Please email hi@robfraser.dev and I’ll pick it up from there." }, { status: 500 })
  }

  return Response.json({ ok: true })
}
