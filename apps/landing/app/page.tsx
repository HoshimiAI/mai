import type { Metadata } from 'next'
import { HomePage } from '@/components/landing/home-page'

export const metadata: Metadata = {
  title: 'Personal AI, on your terms',
  description:
    'Mai is an open-source project building toward a local-first, always-on personal AI assistant.',
}

export default function Page() {
  return <HomePage />
}
