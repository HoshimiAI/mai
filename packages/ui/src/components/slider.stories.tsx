import type { Meta, StoryObj } from "@storybook/react-vite"

import { Slider } from "./slider.js"

const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-full max-w-sm space-y-3">
      <p id="volume-label" className="text-sm font-medium">
        Volume
      </p>
      <Slider
        aria-labelledby="volume-label"
        min={0}
        max={100}
        defaultValue={[65]}
      />
    </div>
  ),
}
