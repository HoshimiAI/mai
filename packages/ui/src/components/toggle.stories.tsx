import type { Meta, StoryObj } from "@storybook/react-vite"

import { Toggle } from "./toggle.js"

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { children: "Bold", "aria-label": "Toggle bold formatting" },
}

export const Pressed: Story = {
  args: {
    children: "Bold",
    "aria-label": "Toggle bold formatting",
    defaultPressed: true,
  },
}
