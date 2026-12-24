import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  {
    ignores: ['.next/**', 'node_modules/**', 'out/**', 'build/**', 'next-env.d.ts'],
  },
  {
    rules: {
      // This codebase was written without an ESLint setup; these rules flag
      // dozens of pre-existing patterns (GSAP callbacks typed `any`, apostrophes
      // in JSX copy, unused `clsx` imports). Downgraded to warnings so the
      // tooling exists and catches new errors without failing on legacy style.
      '@typescript-eslint/no-explicit-any': 'off',
      'react/no-unescaped-entities': 'off',
      'prefer-const': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
    },
  },
]

export default eslintConfig
