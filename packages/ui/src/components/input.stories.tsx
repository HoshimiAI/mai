import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "./input.js"
import { Label } from "./label.js"

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="email">Email address</Label>
      <Input id="email" type="email" placeholder="name@example.com" />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Input aria-label="Disabled input" placeholder="Unavailable" disabled />
  ),
}

export const Invalid: Story = {
  render: () => (
    <Input
      aria-label="Invalid email"
      type="email"
      aria-invalid="true"
      defaultValue="not-an-email"
    />
  ),
}
