import type { Meta, StoryObj } from "@storybook/react-vite"

import { Separator } from "./separator.js"

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="w-64 space-y-3 text-sm">
      <p>Account details</p>
      <Separator />
      <p className="text-muted-foreground">Manage your profile and security.</p>
    </div>
  ),
}
