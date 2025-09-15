/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import { withPlausibleProxy } from 'next-plausible'
import { fileURLToPath } from 'node:url'
import createJiti from 'jiti'
const jiti = createJiti(fileURLToPath(import.meta.url))

jiti('./src/env.ts')

const plausibleSettings = {
  subdirectory: 'plausible',
  scriptName: 'script',
  customDomain: 'https://plausible.debacode.de',
}

/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  images: {
    domains: ['bnrguqmlfoaalfgqkucx.supabase.co'], 
  },
}

const configWithPlausible = withPlausibleProxy(plausibleSettings)(config)

export default configWithPlausible
