import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible.js"
import { Button } from "@mai-agent/ui/components/button"

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Collapsible className="w-full max-w-sm">
      <div className="flex items-center justify-between gap-4 rounded-lg border px-4 py-3">
        <div>
          <p className="font-medium">Notifications</p>
          <p className="text-sm text-muted-foreground">
            Your notification preferences
          </p>
        </div>
        <CollapsibleTrigger render={<Button variant="outline" size="sm" />}>
          Manage
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="pt-3 text-sm text-muted-foreground">
        Email updates are enabled for mentions and assigned tasks.
      </CollapsibleContent>
    </Collapsible>
  ),
}
