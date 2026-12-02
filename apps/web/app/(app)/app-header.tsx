"use client"

import { SidebarTrigger, useSidebar } from "@mai/ui/components/sidebar"
import { usePathname } from "next/navigation"

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/chat": "Chat",
  "/inbox": "Inbox",
  "/activity": "Activity",
  "/cycle": "Cycle",
}

export function AppHeader() {
  const { isMobile, state } = useSidebar()
  const pathname = usePathname()
  const isCollapsed = !isMobile && state === "collapsed"
  const title = pageTitles[pathname] ?? "Home"

  return (
    <header className="relative flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-full w-(--sidebar-width) border-b" />
      <div
        className="flex items-center gap-2 transition-[margin]"
        style={{
          marginLeft: isCollapsed
            ? "calc(var(--sidebar-width-icon) - var(--sidebar-width))"
            : undefined,
        }}
      >
        <SidebarTrigger aria-label="Toggle sidebar" />
        <span className="text-sm font-medium">{title}</span>
      </div>
    </header>
  )
}
