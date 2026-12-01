import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./resizable.js"

const meta = {
  title: "Components/Resizable panels",
  component: ResizablePanelGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ResizablePanelGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-48 w-full max-w-2xl overflow-hidden rounded-lg border"
    >
      <ResizablePanel defaultSize={40} minSize={25}>
        <div className="flex h-full items-center justify-center bg-muted/40 p-4 text-sm font-medium">
          Navigation
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize={60} minSize={35}>
        <div className="flex h-full items-center justify-center p-4 text-sm font-medium">
          Main content
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
