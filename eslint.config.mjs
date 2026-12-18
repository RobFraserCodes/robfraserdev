import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"

export default defineConfig([
  ...nextVitals,
  globalIgnores([".next/**", ".velite/**", "out/**", "build/**", "next-env.d.ts", "public/**"]),
])
