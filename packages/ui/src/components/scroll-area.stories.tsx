import type { Meta, StoryObj } from "@storybook/react-vite"

import { ScrollArea } from "./scroll-area.js"

const meta = {
  title: "Components/Scroll area",
  component: ScrollArea,
  tags: ["autodocs"],
} satisfies Meta<typeof ScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ScrollArea
      role="region"
      aria-label="Recent activity"
      className="h-64 w-full max-w-md rounded-lg border p-4"
    >
      <ol className="space-y-4">
        {[
          ["Today, 10:42 AM", "Mina updated the project brief."],
          ["Today, 9:18 AM", "Alex uploaded a new design review."],
          ["Yesterday, 4:35 PM", "Sam invited two teammates."],
          ["Yesterday, 2:04 PM", "You created the project workspace."],
          ["Monday, 11:20 AM", "The team completed onboarding."],
          ["Monday, 9:05 AM", "Your workspace was created."],
        ].map(([time, activity]) => (
          <li
            key={`${time}-${activity}`}
            className="border-b pb-3 last:border-0"
          >
            <p className="text-sm">{activity}</p>
            <time className="text-xs text-muted-foreground">{time}</time>
          </li>
        ))}
      </ol>
    </ScrollArea>
  ),
}
