import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Attachment,
  AttachmentAction,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "./attachment.js"
import { FileTextIcon, XIcon } from "lucide-react"

const meta = {
  title: "Components/Attachment",
  component: Attachment,
  tags: ["autodocs"],
} satisfies Meta<typeof Attachment>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <AttachmentGroup aria-label="Attachments">
      <Attachment aria-label="Project brief.pdf">
        <AttachmentMedia aria-hidden="true">
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>Project brief.pdf</AttachmentTitle>
          <AttachmentDescription>PDF · 1.2 MB</AttachmentDescription>
        </AttachmentContent>
        <AttachmentAction aria-label="Remove project brief.pdf">
          <XIcon />
        </AttachmentAction>
      </Attachment>
    </AttachmentGroup>
  ),
}
