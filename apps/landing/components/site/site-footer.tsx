import Link from "next/link"
import { siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/50 px-6 sm:px-16">
      <div className="grid w-full gap-12 py-12 sm:py-16 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <div className="max-w-md">
          <Link
            href="/"
            className="text-xl font-semibold tracking-[-0.04em] text-foreground"
          >
            {siteConfig.name}
            <span className="text-primary">.</span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            An open-source, local-first personal AI agent. Built in the open,
            with you in control.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-8">
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  className="text-foreground/75 transition-colors hover:text-foreground"
                  href="/#principles"
                >
                  Principles
                </Link>
              </li>
              <li>
                <Link
                  className="text-foreground/75 transition-colors hover:text-foreground"
                  href="/#showcase"
                >
                  Direction
                </Link>
              </li>
              <li>
                <a
                  className="text-foreground/75 transition-colors hover:text-foreground"
                  href={siteConfig.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Documentation <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Community
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  className="text-foreground/75 transition-colors hover:text-foreground"
                  href={siteConfig.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  className="text-foreground/75 transition-colors hover:text-foreground"
                  href={siteConfig.directionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Product direction <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="flex w-full flex-col gap-3 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Open source, built in
          the open.
        </p>
        <a
          href={siteConfig.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit transition-colors hover:text-foreground"
        >
          Made for more signal, less busywork <span aria-hidden="true">↗</span>
        </a>
      </div>
    </footer>
  )
}
