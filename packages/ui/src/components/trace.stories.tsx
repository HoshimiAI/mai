import type { Meta, StoryObj } from "@storybook/react-vite"

import { CheckCircle2Icon, CircleDashedIcon } from "lucide-react"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace.js"

const meta = {
  title: "Components/Trace",
  component: Trace,
  tags: ["autodocs"],
} satisfies Meta<typeof Trace>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Trace role="region" aria-label="Deployment progress" className="max-w-lg">
      <TraceLine status="running">
        <TraceIcon>
          <CircleDashedIcon aria-hidden="true" className="animate-spin" />
        </TraceIcon>
        <TraceTitle>Building production bundle</TraceTitle>
        <TraceDescription>in progress</TraceDescription>
      </TraceLine>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <CheckCircle2Icon aria-hidden="true" />
            </TraceIcon>
            <TraceTitle>Install dependencies</TraceTitle>
            <TraceDescription>completed</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          Installed dependencies and prepared the workspace for the build.
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
}
