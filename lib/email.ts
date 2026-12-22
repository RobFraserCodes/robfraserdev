import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2"

// Amazon SES (same setup as the matchday project).
// Required env: AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, EMAIL_FROM_ADDRESS
// (a verified SES identity). Optional: CONTACT_TO_ADDRESS (defaults to hi@robfraser.dev).

let client: SESv2Client | undefined

function getClient() {
  if (!client) {
    const { AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env
    if (!AWS_REGION || !AWS_ACCESS_KEY_ID || !AWS_SECRET_ACCESS_KEY) {
      throw new Error("AWS SES is not configured (AWS_REGION / AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY)")
    }
    client = new SESv2Client({
      region: AWS_REGION,
      credentials: { accessKeyId: AWS_ACCESS_KEY_ID, secretAccessKey: AWS_SECRET_ACCESS_KEY },
    })
  }
  return client
}

export async function sendEmail({
  subject,
  html,
  text,
  replyTo,
}: {
  subject: string
  replyTo?: string
} & ({ html: string; text?: string } | { text: string; html?: string })) {
  const from = process.env.EMAIL_FROM_ADDRESS
  if (!from) throw new Error("EMAIL_FROM_ADDRESS is not configured")
  const to = process.env.CONTACT_TO_ADDRESS || "hi@robfraser.dev"

  await getClient().send(
    new SendEmailCommand({
      FromEmailAddress: from,
      Destination: { ToAddresses: [to] },
      ReplyToAddresses: replyTo ? [replyTo] : undefined,
      Content: {
        Simple: {
          Subject: { Data: subject, Charset: "UTF-8" },
          Body: {
          Html: html === undefined ? undefined : { Data: html, Charset: "UTF-8" },
          Text: text === undefined ? undefined : { Data: text, Charset: "UTF-8" },
        },
        },
      },
    })
  )
}
