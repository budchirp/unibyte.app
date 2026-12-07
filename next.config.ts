import type { NextConfig } from 'next'

import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts')

export default withNextIntl({
  allowedDevOrigins: ['192.168.1.*'],
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    authInterrupts: true
  }
} as NextConfig)
