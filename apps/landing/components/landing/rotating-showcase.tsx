"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, type Variants } from "motion/react"

const showcaseCases = [
  {
    eyebrow: "DAILY BRIEFING",
    title: "Start with what matters today",
    description:
      "Mai could bring your calendar, reminders, and relevant context into one clear view of the day.",
  },
  {
    eyebrow: "INBOX TRIAGE",
    title: "Find the messages that need you",
    description:
      "Important threads could stand out while routine updates wait until you have time for them.",
  },
  {
    eyebrow: "REPLY PREPARATION",
    title: "Move from email to a ready reply",
    description:
      "Mai could gather the context and prepare a draft for you to review before it goes anywhere.",
  },
  {
    eyebrow: "MEETING PREP",
    title: "Walk in with the right context",
    description:
      "Relevant notes, recent messages, and open follow-ups could be ready before a meeting begins.",
  },
  {
    eyebrow: "CALENDAR AWARENESS",
    title: "Make room for the day to work",
    description:
      "Potential conflicts and tight transitions could be surfaced while there is still time to adjust.",
  },
  {
    eyebrow: "FOLLOW-UPS",
    title: "Keep the next step in view",
    description:
      "Promises and pending replies could stay connected to the people and work they came from.",
  },
  {
    eyebrow: "REMINDER TIMING",
    title: "Remember at the useful moment",
    description:
      "A reminder could arrive with enough context to make the next action clear.",
  },
  {
    eyebrow: "PROJECT CONTEXT",
    title: "Pick up where your work left off",
    description:
      "Mai could bring together decisions, open questions, and recent activity around a project.",
  },
  {
    eyebrow: "QUIET MONITORING",
    title: "Hear about the changes that matter",
    description:
      "Instead of asking you to watch everything, Mai could surface meaningful changes when they happen.",
  },
]

const READ_DURATION_MS = 6000

const showcaseGroupVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
  exit: { transition: { staggerChildren: 0.12 } },
}

const showcaseCaseVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: "easeInOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.28, ease: "easeInOut" },
  },
}

export function RotatingShowcase() {
  const [groupIndex, setGroupIndex] = useState(0)
  const [typedCharacters, setTypedCharacters] = useState(0)
  const visibleCases = showcaseCases.slice(groupIndex * 3, groupIndex * 3 + 3)
  const longestTitleLength = Math.max(
    ...visibleCases.map((showcaseCase) => showcaseCase.title.length)
  )

  useEffect(() => {
    const isTyping = typedCharacters < longestTitleLength
    const timeout = window.setTimeout(
      () => {
        if (isTyping) {
          setTypedCharacters((current) => current + 1)
        } else {
          setGroupIndex((current) => (current + 1) % (showcaseCases.length / 3))
          setTypedCharacters(0)
        }
      },
      isTyping ? 42 : READ_DURATION_MS
    )

    return () => window.clearTimeout(timeout)
  }, [longestTitleLength, typedCharacters])

  return (
    <div className="mt-16 grid gap-0">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={groupIndex}
          aria-live="off"
          className="grid gap-0"
          variants={showcaseGroupVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {visibleCases.map((showcaseCase, index) => (
            <motion.article
              key={showcaseCase.eyebrow}
              className="border-t border-border py-8 lg:py-9"
              variants={showcaseCaseVariants}
            >
              <div className="flex items-center gap-4">
                <span className="text-xs font-medium tracking-[0.16em] text-muted-foreground">
                  {String(groupIndex * 3 + index + 1).padStart(2, "0")}
                </span>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-primary">
                  {showcaseCase.eyebrow}
                </p>
              </div>
              <div className="pt-10">
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-card-foreground">
                  {showcaseCase.title.slice(0, typedCharacters)}
                  {typedCharacters < showcaseCase.title.length && (
                    <span
                      aria-hidden="true"
                      className="ml-1 inline-block h-[0.9em] w-px animate-pulse bg-primary align-[-0.08em]"
                    />
                  )}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {showcaseCase.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
