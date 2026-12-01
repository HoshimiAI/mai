import type { Meta, StoryObj } from "@storybook/react-vite"

import { AspectRatio } from "./aspect-ratio.js"

const meta = {
  title: "Components/Aspect ratio",
  component: AspectRatio,
  tags: ["autodocs"],
} satisfies Meta<typeof AspectRatio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { ratio: 16 / 9 },
  render: () => (
    <AspectRatio
      ratio={16 / 9}
      className="grid place-items-center rounded-lg bg-muted text-sm text-muted-foreground"
    >
      16:9 content area
    </AspectRatio>
  ),
}
