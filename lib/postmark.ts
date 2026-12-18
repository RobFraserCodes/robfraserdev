import { ServerClient } from "postmark"

let client: ServerClient | undefined

// Created lazily so builds don't need POSTMARK_API_TOKEN.
export function getPostmarkClient() {
  if (!client) {
    const token = process.env.POSTMARK_API_TOKEN
    if (!token) throw new Error("POSTMARK_API_TOKEN is not set")
    client = new ServerClient(token)
  }
  return client
}
