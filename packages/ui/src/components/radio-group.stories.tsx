import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "./label.js"
import { RadioGroup, RadioGroupItem } from "./radio-group.js"

const meta = {
  title: "Components/Radio group",
  component: RadioGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <RadioGroup
      aria-labelledby="density-label"
      defaultValue="comfortable"
      className="w-full max-w-sm"
    >
      <p id="density-label" className="text-sm font-medium">
        Display density
      </p>
      {[
        ["comfortable", "Comfortable", "More space between items."],
        ["compact", "Compact", "Fit more items on the screen."],
      ].map(([value, title, description]) => (
        <div
          key={value}
          className="flex items-start gap-3 rounded-lg border p-3"
        >
          <RadioGroupItem id={`density-${value}`} value={value} />
          <div className="grid gap-1">
            <Label htmlFor={`density-${value}`}>{title}</Label>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  ),
}
