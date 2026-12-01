import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "./label.js"
import { Input } from "./input.js"

const meta = {
  title: "Components/Label",
  component: Label,
  tags: ["autodocs"],
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="grid w-full max-w-sm gap-2">
      <Label htmlFor="project-name">Project name</Label>
      <Input id="project-name" defaultValue="Mai UI" />
    </div>
  ),
}
