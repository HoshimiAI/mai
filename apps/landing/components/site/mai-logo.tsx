'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll } from 'motion/react'
import styles from './mai-logo.module.css'

const wordmarkPath =
  'M6.17 31 L2.64 31 L2.64 7.73 L6.17 7.73 L13.92 26.77 L21.68 7.73 L25.26 7.73 L25.26 31 L21.73 31 L21.73 22.82 Q21.73 21.12 21.74 19.95 Q21.75 18.78 21.77 17.94 Q21.8 17.1 21.84 16.46 Q21.88 15.82 21.95 15.19 L15.6 31 L12.24 31 L5.92 15.23 Q6.07 16.19 6.12 17.87 Q6.17 19.55 6.17 21.87 Z M33.43 31.4 Q30.93 31.4 29.5 30.07 Q28.06 28.74 28.06 26.57 Q28.06 24.4 29.59 23.11 Q31.12 21.81 33.91 21.58 L38.74 21.2 L38.74 20.81 Q38.74 19.61 38.29 18.89 Q37.85 18.17 37.07 17.85 Q36.29 17.53 35.26 17.53 Q33.45 17.53 32.46 18.26 Q31.48 19 31.48 20.35 L28.52 20.35 Q28.52 18.66 29.37 17.42 Q30.22 16.18 31.79 15.5 Q33.36 14.82 35.42 14.82 Q37.47 14.82 38.96 15.53 Q40.45 16.25 41.28 17.69 Q42.11 19.13 42.11 21.3 L42.11 31 L39.12 31 L38.81 28.56 Q38.25 29.85 36.78 30.63 Q35.3 31.4 33.43 31.4 Z M34.5 28.76 Q36.47 28.76 37.61 27.6 Q38.76 26.43 38.76 24.44 L38.76 23.59 L35.12 23.89 Q33.2 24.05 32.38 24.72 Q31.56 25.39 31.56 26.43 Q31.56 27.6 32.34 28.18 Q33.12 28.76 34.5 28.76 Z M44.92 31 L44.92 15.28 L48.36 15.28 L48.36 31 Z M46.63 11.83 Q45.72 11.83 45.08 11.19 Q44.44 10.56 44.44 9.66 Q44.44 8.75 45.08 8.12 Q45.72 7.48 46.63 7.48 Q47.52 7.48 48.15 8.12 Q48.79 8.75 48.79 9.66 Q48.79 10.56 48.15 11.19 Q47.52 11.83 46.63 11.83 Z M53.8 31.39 Q52.8 31.39 52.08 30.68 Q51.36 29.98 51.36 29 Q51.36 27.99 52.08 27.29 Q52.8 26.59 53.8 26.59 Q54.79 26.59 55.51 27.29 Q56.23 27.99 56.23 29 Q56.23 29.98 55.51 30.68 Q54.79 31.39 53.8 31.39 Z'

const circlePath =
  'M50 14 C59.94 14 68.46 18.06 74.63 24.37 C80.94 30.54 86 40.06 86 50 C86 59.94 80.94 69.46 74.63 75.63 C68.46 81.94 59.94 86 50 86 C40.06 86 31.54 81.94 25.37 75.63 C19.06 69.46 14 59.94 14 50 C14 40.06 19.06 30.54 25.37 24.37 C31.54 18.06 40.06 14 50 14 Z M50 34 C58.84 34 66 41.16 66 50 C66 58.84 58.84 66 50 66 C41.16 66 34 58.84 34 50 C34 41.16 41.16 34 50 34 Z'

const symbolPath =
  'M50 26 C62 26 71 16 75.5 20.5 C80 25 74 40 74 50 C74 62 84 71 79.5 75.5 C75 80 60 74 50 74 C38 74 29 84 20.5 79.5 C16 75 26 60 26 50 C26 38 16 29 20.5 20.5 C25 16 40 26 50 26 Z M50 34 C58.84 34 66 41.16 66 50 C66 58.84 58.84 66 50 66 C41.16 66 34 58.84 34 50 C34 41.16 41.16 34 50 34 Z'

export function MaiLogo({ label }: { label: string }) {
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion() ?? false
  const { scrollY } = useScroll()
  const active = scrolled

  useEffect(() => {
    const updateLogoState = (position: number) => {
      setScrolled(position > 64)
    }

    updateLogoState(scrollY.get())
    return scrollY.on('change', updateLogoState)
  }, [scrollY])

  return (
    <Link
      href="/"
      aria-label={label}
      className="inline-flex h-7 items-center text-zinc-950"
    >
      <span className={styles.frame} aria-hidden="true">
        <motion.svg
          className={styles.wordmark}
          viewBox="0 0 58 40"
          focusable="false"
          initial={false}
          animate={
            active
              ? { opacity: 0, scale: 0.08, rotate: 360 }
              : { opacity: 1, scale: 1, rotate: 0 }
          }
          transition={{
            duration: reduceMotion ? 0 : active ? 0.62 : 0.32,
            delay: reduceMotion ? 0 : active ? 0 : 0.48,
            ease: active ? [0.45, 0, 0.55, 1] : [0.2, 0.8, 0.2, 1],
          }}
        >
          <path fill="#09090b" d={wordmarkPath} />
        </motion.svg>
        <motion.svg
          className={styles.symbol}
          viewBox="0 0 100 100"
          focusable="false"
          initial={false}
          animate={{
            opacity: active ? 1 : 0,
            scale: active ? 1 : 0.68,
          }}
          transition={{
            opacity: {
              duration: reduceMotion ? 0 : active ? 0.26 : 0.18,
              delay: reduceMotion ? 0 : active ? 0.42 : 0.48,
            },
            scale: {
              duration: reduceMotion ? 0 : active ? 0.54 : 0.34,
              delay: reduceMotion ? 0 : active ? 0.42 : 0.48,
              ease: [0.2, 0.8, 0.2, 1],
            },
          }}
        >
          <motion.path
            fill="#09090b"
            fillRule="evenodd"
            d={circlePath}
            animate={{ d: active ? symbolPath : circlePath }}
            transition={{
              d: {
                duration: reduceMotion ? 0 : 0.48,
                delay: reduceMotion ? 0 : active ? 0.68 : 0,
                ease: [0.2, 0.8, 0.2, 1],
              },
            }}
          />
        </motion.svg>
      </span>
    </Link>
  )
}
