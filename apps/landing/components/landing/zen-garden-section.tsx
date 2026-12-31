"use client"

import Link from "next/link"
import { useRef } from "react"
import { useScroll, useTransform } from "motion/react"
import { PaperTexturedImage } from "./paper-textured-image"

export function ZenGardenSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 50%", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15])

  return (
    <section ref={sectionRef} className="w-full overflow-hidden py-12 sm:py-16">
      <figure>
        <PaperTexturedImage y={imageY} scale={imageScale} />
        <figcaption className="mt-3 text-sm text-muted-foreground">
          Photo by{" "}
          <Link
            href="https://www.pexels.com/photo/ornaments-on-sand-in-a-wooden-box-8180654/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Roman Odintsov on Pexels
          </Link>
        </figcaption>
      </figure>
    </section>
  )
}
