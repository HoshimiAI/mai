import Link from "next/link"
import { AppHeader } from "./app-header"
import { AppNavigation } from "./app-navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from "@mai/ui/components/sidebar"

export default function AppLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" preserveContentPosition>
        <SidebarHeader className="h-14 justify-center border-b px-4">
          <Link href="/" className="text-lg font-medium tracking-tight">
            <span className="group-data-[collapsible=icon]:hidden">Mai.</span>
            <span className="hidden group-data-[collapsible=icon]:inline">M</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <AppNavigation />
        </SidebarContent>
        <div className="mt-auto p-3">
          <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent p-2">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-xs font-medium">AC</div>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-medium">Alex Chen</p>
              <p className="truncate text-xs text-muted-foreground">Personal workspace</p>
            </div>
          </div>
        </div>
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
