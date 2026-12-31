import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'
import { Button } from '@mai-agent/ui/components/button'
import { RotatingHeroTitle } from './rotating-hero-title'
import { RotatingShowcase } from './rotating-showcase'
import { RandomUnicodeWord } from './random-unicode-word'
import { ZenGardenSection } from './zen-garden-section'
import { ArrowRightIcon } from '@mai-agent/ui/lib/icons'

const principles = [
  {
    number: '01',
    title: 'Context before chat',
    description:
      'Mai is being shaped around what is happening in your work and life. Chat is one way to reach your assistant, not the whole product.',
    tone: 'bg-primary text-primary-foreground',
  },
  {
    number: '02',
    title: 'Private by default',
    description:
      'Personal data should stay local by default, with clear boundaries around what leaves your environment.',
    tone: 'bg-secondary text-secondary-foreground',
  },
  {
    number: '03',
    title: 'Prepare before acting',
    description:
      'Mai should do useful thinking and prepare work first. Actions stay visible and follow the permissions you grant.',
    tone: 'bg-muted text-muted-foreground',
  },
]

const operatingSteps = [
  ['01', 'Notice', 'A meaningful event arrives.'],
  ['02', 'Understand', 'Mai gathers relevant context.'],
  ['03', 'Prepare', 'It decides whether to do nothing, notify you, or prepare work.'],
  ['04', 'Keep you in control', 'You review the result and approve actions when needed.'],
]

function ArrowLink({
  href,
  children,
  external = false,
  variant = 'outline',
}: {
  href: string
  children: React.ReactNode
  external?: boolean
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'link'
}) {
  return (
    <Button
      variant={variant}
      nativeButton={false}
      render={
        <Link
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        />
      }
    >
      {children} <span aria-hidden="true">{external ? '↗' : '↓'}</span>
    </Button>
  )
}

function HeroSection() {
  return (
    <section className="relative isolate my-16 flex min-h-[calc(100svh-11.5rem)] w-full flex-col justify-center overflow-hidden rounded-xl bg-[url('/images/mai-zen-garden.jpg')] bg-cover bg-center px-7 py-20 sm:px-12 lg:py-24">
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/mai-zen-garden.jpg"
        className="absolute inset-0 -z-20 size-full object-cover motion-reduce:hidden"
      >
        <source src="/nagano.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/10"
      />
      <div className="max-w-4xl">
        <RotatingHeroTitle />
        <p className="mt-7 max-w-xl text-md leading-8 text-white/85 sm:leading-9">
          We’re building always-on personal assistant that works with your
          context, local, and keeps you in control.
        </p>
      </div>
      <div className="mt-7">
        <Button size="lg" variant="secondary">
          Get Mai.
          <ArrowRightIcon/>
        </Button>
      </div>
      <p className="absolute bottom-5 right-7 text-xs text-white/75 sm:right-12">
        Video:{' '}
        <a
          href="https://www.pexels.com/video/sunlight-over-city-12133706/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-white/50 underline-offset-2 transition-colors hover:text-white"
        >
          Pexels <span aria-hidden="true">↗</span>
        </a>
      </p>
    </section>
  )
}

function PrinciplesSection() {
  return (
    <section id="principles" className="scroll-mt-12 pt-28 sm:pt-36">
      <div className="w-full">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            The principles
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
            More <span className="sr-only">signal</span>
            <RandomUnicodeWord word="signal" />. Less busywork.
          </h2>
          {/*<p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Mai’s product direction starts with a few simple ideas about how a
            personal assistant should work.
          </p>*/}
        </div>
        <div className="mt-16 grid gap-0 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="border-t border-border px-1 py-8 sm:px-5 sm:py-9 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.16em] text-muted-foreground">
                  {principle.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-9 place-items-center rounded-full text-sm ${principle.tone}`}
                >
                  {principle.number === '01'
                    ? '◎'
                    : principle.number === '02'
                      ? '⌂'
                      : '↗'}
                </span>
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-tight text-card-foreground">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function OperatingLoopSection() {
  return (
    <section className="rounded-[2rem] bg-primary px-6 py-24 text-primary-foreground sm:px-12 sm:py-32">
      <div className="mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
            Product direction
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">
            From an event to a useful next step.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-primary-foreground/75">
            Mai is intended to understand what changed, decide whether it
            matters, and help without making you prompt for every small thing.
          </p>
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link
                href={siteConfig.directionUrl}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            Read the product direction <span aria-hidden="true">↗</span>
          </Button>
        </div>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {operatingSteps.map(([number, title, description]) => (
            <li
              key={number}
              className="border-t border-primary-foreground/20 pt-5 sm:pt-7"
            >
              <p className="text-xs font-medium tracking-[0.16em] text-primary-foreground/70">
                STEP {number}
              </p>
              <h3 className="mt-6 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-primary-foreground/65">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ShowcaseSection() {
  return (
    <section id="showcase" className="scroll-mt-12 pb-28 sm:pb-36 sm:pt-36">
      <div className="w-full">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              The experience we’re aiming for
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
              Helpful work should be visible.
            </h2>
          </div>
        </div>

        <RotatingShowcase />
      </div>
    </section>
  )
}

function ClosingSection() {
  return (
    <section className="w-full pb-28 sm:pb-36">
      <div className="overflow-hidden rounded-xl bg-secondary px-8 py-16 sm:px-14 sm:py-20 lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/70">
            Built in the open
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-secondary-foreground sm:text-5xl">
            Follow Mai as it takes shape.
          </h2>
        </div>
        <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
          <Button>
            Get Mai.
          </Button>
          <ArrowLink href={siteConfig.repositoryUrl} external variant="link">
            Github
          </ArrowLink>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PrinciplesSection />
      {/*<OperatingLoopSection />*/}
      <ZenGardenSection />
      <ShowcaseSection />
      <ClosingSection />
    </>
  )
}
