import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const identifierLength = {
  selector: ["function", "variable", "parameter"],
  format: null,
  custom: { regex: "^.{6,}$", match: true },
}

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{js,mjs,ts,tsx}"],
    rules: {
      "@typescript-eslint/naming-convention": ["error", identifierLength],
    },
  },
  {
    files: ["app/**/route.{js,ts}"],
    rules: {
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: ["function", "variable"],
          modifiers: ["exported"],
          filter: { regex: "^(GET|HEAD|PATCH|POST|PUT)$", match: true },
          format: null,
        },
        identifierLength,
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
])

export default eslintConfig
