import { createRequire } from "node:module"
import babelParser from "@babel/eslint-parser"
import js from "@eslint/js"
import eslintConfigPrettier from "eslint-config-prettier"
import onlyWarn from "eslint-plugin-only-warn"
import react from "eslint-plugin-react"
import turboPlugin from "eslint-plugin-turbo"
import tseslint from "typescript-eslint"

const require = createRequire(import.meta.url)
const files = ["**/*.{js,mjs,cjs,jsx,ts,tsx}"]

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config[]}
 */
export const config = [
  { ...js.configs.recommended, files },
  { ...eslintConfigPrettier, files },
  {
    files,
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: [require.resolve("@babel/preset-typescript")],
          parserOpts: {
            plugins: ["jsx"],
          },
        },
      },
    },
    plugins: {
      react,
      turbo: turboPlugin,
    },
    rules: {
      "react/jsx-uses-vars": "error",
      "turbo/no-undeclared-env-vars": "warn",
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
    },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "off",
      "@typescript-eslint/no-unused-vars": "error",
    },
  },
  {
    files,
    plugins: {
      onlyWarn,
    },
  },
  {
    files,
    ignores: ["dist/**"],
  },
]
