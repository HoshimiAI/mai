import Link from 'next/link'
import { HeaderBanner } from '@/components/site/header-banner'
import { MaiLogo } from '@/components/site/mai-logo'
import { siteConfig } from '@/lib/site-config'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/50 backdrop-blur-md">
      <HeaderBanner {...siteConfig.announcement} />
      <nav
        aria-label="Main navigation"
        className="flex w-full flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 sm:px-20"
      >
        <MaiLogo label={`${siteConfig.name} home`} />
        <div className="flex items-center gap-4 sm:gap-8">
          <Link
            href="/#principles"
            className="text-sm text-zinc-600 hover:text-zinc-950"
          >
            Principles
          </Link>
          <Link
            href="/#showcase"
            className="text-sm text-zinc-600 hover:text-zinc-950"
          >
            Direction
          </Link>
          <a
            href={siteConfig.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-600 hover:text-zinc-950"
          >
            Docs
          </a>
          <a
            href={siteConfig.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-600 hover:text-zinc-950"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  )
}
