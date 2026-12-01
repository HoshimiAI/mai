import type { Meta, StoryObj } from "@storybook/react-vite"

import { Switch } from "./switch.js"
import { Label } from "./label.js"

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <div className="flex items-center justify-between gap-8">
      <Label htmlFor="product-updates">Product updates</Label>
      <Switch id="product-updates" defaultChecked />
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="disabled-setting" disabled />
      <Label htmlFor="disabled-setting">Unavailable setting</Label>
    </div>
  ),
}
