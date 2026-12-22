import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

// Email (AWS SES) vars are read lazily in lib/email.ts so builds don't need them.
export const env = createEnv({
  server: {},
  client: {
    NEXT_PUBLIC_APP_URL: z.string().min(1),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
})
