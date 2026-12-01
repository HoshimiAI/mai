import type { Meta, StoryObj } from "@storybook/react-vite"

import { Kbd } from "./kbd.js"

const meta = {
  title: "Components/Keyboard shortcut",
  component: Kbd,
  tags: ["autodocs"],
} satisfies Meta<typeof Kbd>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      Open search <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </p>
  ),
}
