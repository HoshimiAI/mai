import type { Meta, StoryObj } from "@storybook/react-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs.js"

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-full max-w-lg">
      <TabsList aria-label="Project sections">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="pt-4">
        <h3 className="font-medium">Project overview</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Track goals, owners, and milestones for this project.
        </p>
      </TabsContent>
      <TabsContent value="activity" className="pt-4">
        <h3 className="font-medium">Recent activity</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Your team’s latest updates will appear here.
        </p>
      </TabsContent>
      <TabsContent value="settings" className="pt-4">
        <h3 className="font-medium">Project settings</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage access and notification preferences.
        </p>
      </TabsContent>
    </Tabs>
  ),
}
