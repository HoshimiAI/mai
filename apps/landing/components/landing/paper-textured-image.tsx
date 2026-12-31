"use client"

import { PaperTexture } from "@paper-design/shaders-react"
import { motion, type MotionValue } from "motion/react"

export function PaperTexturedImage({
  y,
  scale,
}: {
  y: MotionValue<string>
  scale: MotionValue<number>
}) {
  return (
    <div
      role="img"
      aria-label="Miniature Zen garden with raked sand, stones, and ornaments in a wooden box"
      className="relative aspect-[3/1] w-full overflow-hidden rounded-xl bg-[#f3f0e8]"
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-x-0 -inset-y-[10%] will-change-transform"
      >
        <PaperTexture
          aria-hidden="true"
          className="size-full"
          width="100%"
          height="100%"
          image="/images/mai-zen-garden.jpg"
          colorBack="#f3f0e8"
          colorPaper="#fffdf7"
          colorShadow="#827b6b"
          blending={0.62}
          distortion={0.34}
          clip
          fit="cover"
          scale={1.05}
          seed={29}
          roughness={0.3}
          roughnessSize={0.72}
          fiber={0.32}
          fiberSize={0.72}
          folds={0}
          wrinkles={0}
          wrinkleSize={0.7}
          crumples={0}
          crumpleCount={6}
          drops={0.12}
          minPixelRatio={1}
          maxPixelCount={1200000}
        />
      </motion.div>
    </div>
  )
}
