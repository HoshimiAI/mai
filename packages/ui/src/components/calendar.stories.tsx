import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"

import { Calendar } from "./calendar.js"

const meta = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function CalendarStory() {
    const [selected, setSelected] = useState<Date | undefined>(
      new Date(2026, 0, 15)
    )

    return (
      <Calendar
        mode="single"
        selected={selected}
        onSelect={setSelected}
        defaultMonth={selected}
        aria-label="Choose a date"
      />
    )
  },
}
