'use client'

import { useState } from 'react'
import { Button } from '@mai-agent/ui/components/button'
import { XIcon } from '@mai-agent/ui/lib/icons'

type HeaderBannerProps = {
  enabled: boolean
  message: string
  actionLabel: string
  href: string
}

export function HeaderBanner({
  enabled,
  message,
  actionLabel,
  href,
}: HeaderBannerProps) {
  const [visible, setVisible] = useState(true)

  if (!enabled || !visible) return null

  return (
    <aside
      aria-label="Announcement"
      className="relative border-b border-zinc-800 bg-zinc-950 text-white"
    >
      <div className="flex min-h-10 flex-wrap items-center justify-center gap-x-3 gap-y-1 px-11 py-2 text-center text-xs sm:px-20">
        <p className="text-white/75">{message}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
        >
          {actionLabel}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        aria-label="Dismiss announcement"
        onClick={() => setVisible(false)}
        className="absolute top-1/2 right-3 -translate-y-1/2 text-white hover:bg-white/10 hover:text-white"
      >
        <XIcon aria-hidden="true" />
      </Button>
    </aside>
  )
}
