import type { Meta, StoryObj } from "@storybook/react-vite"

import { Textarea } from "./textarea.js"
import { Label } from "./label.js"

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="feedback">Feedback</Label>
      <Textarea id="feedback" placeholder="Tell us what you think…" />
    </div>
  ),
}

export const Invalid: Story = {
  render: () => (
    <Textarea
      aria-label="Invalid feedback"
      aria-invalid="true"
      defaultValue="Please review this response."
    />
  ),
}
