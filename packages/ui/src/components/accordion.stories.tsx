import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion.js"

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { defaultValue: ["account"] },
  render: () => (
    <Accordion defaultValue={["account"]} className="w-[min(100%,32rem)]">
      <AccordionItem value="account">
        <AccordionTrigger>Manage your account</AccordionTrigger>
        <AccordionContent>
          Update your profile, email address, and account preferences.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="billing">
        <AccordionTrigger>Billing and plans</AccordionTrigger>
        <AccordionContent>
          Review your current plan, invoices, and payment methods.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>Contact support</AccordionTrigger>
        <AccordionContent>
          Find help with setup, troubleshooting, and product questions.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}
