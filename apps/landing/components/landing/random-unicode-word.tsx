"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useInView } from "motion/react"

const glyphs = Array.from("!#$%&*+-=?@^_~ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789")

function randomGlyph() {
  return glyphs[Math.floor(Math.random() * glyphs.length)] ?? "?"
}

export function RandomUnicodeWord({ word }: { word: string }) {
  const [display, setDisplay] = useState(word)
  const wordRef = useRef<HTMLSpanElement>(null)
  const isInView = useInView(wordRef, { once: true, amount: 0.5 })
  const letters = useMemo(() => Array.from(word), [word])
  const displayLetters = display === word ? letters : Array.from(display)

  useEffect(() => {
    setDisplay(word)
    if (!isInView || letters.length === 0) return

    let revealTimer: number | undefined

    const scrambleAndReveal = () => {
      if (revealTimer !== undefined) window.clearInterval(revealTimer)

      let revealed = 0
      setDisplay(letters.map(() => randomGlyph()).join(""))

      revealTimer = window.setInterval(() => {
        revealed += 1
        setDisplay(
          letters
            .map((letter, index) => (index < revealed ? letter : randomGlyph()))
            .join("")
        )

        if (revealed >= letters.length) {
          window.clearInterval(revealTimer)
          revealTimer = undefined
        }
      }, 85)
    }

    scrambleAndReveal()
    const interval = window.setInterval(scrambleAndReveal, 5200)
    return () => {
      window.clearInterval(interval)
      if (revealTimer !== undefined) window.clearInterval(revealTimer)
    }
  }, [isInView, letters, word])

  return (
    <>
      <span className="sr-only">{word}</span>
      <span
        ref={wordRef}
        aria-hidden="true"
        className="inline-flex font-mono text-primary"
      >
        {letters.map((letter, index) => (
          <span key={index} className="inline-block w-[1ch] text-center">
            {displayLetters[index] ?? letter}
          </span>
        ))}
      </span>
    </>
  )
}
