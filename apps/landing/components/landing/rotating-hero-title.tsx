"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

const phrases = ["Personal AI", "Proactive AI", "Always-on AI"]

export function RotatingHeroTitle() {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [showMai, setShowMai] = useState(false)
  const [width, setWidth] = useState<number | null>(null)
  const measurementRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (showMai) {
      setWidth(null)
      return
    }

    let isActive = true

    const measurePhrase = () => {
      const measuredWidth =
        measurementRef.current?.getBoundingClientRect().width
      if (isActive && measuredWidth !== undefined) setWidth(measuredWidth)
    }

    measurePhrase()
    const observer = new ResizeObserver(measurePhrase)
    if (measurementRef.current) observer.observe(measurementRef.current)
    window.addEventListener("resize", measurePhrase)
    void document.fonts.ready.then(measurePhrase)

    return () => {
      isActive = false
      observer.disconnect()
      window.removeEventListener("resize", measurePhrase)
    }
  }, [phraseIndex, showMai])

  useEffect(() => {
    const timeout = window.setTimeout(
      () => {
        if (showMai) {
          setPhraseIndex(0)
          setShowMai(false)
        } else if (phraseIndex === phrases.length - 1) {
          setShowMai(true)
        } else {
          setPhraseIndex((currentIndex) => currentIndex + 1)
        }
      },
      showMai ? 4800 : 2400
    )

    return () => window.clearTimeout(timeout)
  }, [phraseIndex, showMai])

  return (
    <h1 className="relative mt-7 w-fit max-w-full text-2xl leading-[0.98] font-semibold tracking-[-0.055em] text-white sm:text-4xl">
      <AnimatePresence initial={false} mode="wait">
        {showMai ? (
          <motion.span
            key="mai"
            className="inline-block overflow-hidden whitespace-nowrap"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{
              width: { duration: 0.55, ease: "easeInOut" },
              opacity: { duration: 0.25 },
            }}
          >
            Mai.
          </motion.span>
        ) : (
          <motion.span
            key="rotating-title"
            className="relative inline-block overflow-hidden whitespace-nowrap"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{
              width: { duration: 0.55, ease: "easeInOut" },
              opacity: { duration: 0.25 },
            }}
          >
            Your&nbsp;&nbsp;
            <motion.span
              className="relative inline-block h-[1em] overflow-hidden align-bottom whitespace-nowrap"
              animate={{ width: width ?? "auto" }}
              transition={{ width: { duration: 0.55, ease: "easeInOut" } }}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={phrases[phraseIndex]}
                  aria-live="off"
                  className={
                    width === null
                      ? "relative inline-block whitespace-nowrap"
                      : "absolute inset-x-0 top-0 whitespace-nowrap"
                  }
                  initial={{ opacity: 0, y: "-110%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  exit={{ opacity: 0, y: "110%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {phrases[phraseIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.span>
            &nbsp; , On local
            <span
              ref={measurementRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute top-0 left-0 whitespace-nowrap"
            >
              {phrases[phraseIndex]}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </h1>
  )
}
