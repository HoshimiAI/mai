import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "./code-block.js"

const meta = {
  title: "Components/Code block",
  component: CodeBlock,
  tags: ["autodocs"],
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {},
  render: () => (
    <CodeBlock className="w-full max-w-xl">
      <CodeBlockHeader>
        <CodeBlockTitle>greeting.ts</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton
            value={
              "export function greet(name: string) {\n  return `Hello, ${name}!`\n}"
            }
          />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent lineNumbers>
        {"export function greet(name: string) {\n  return `Hello, ${name}!`\n}"}
      </CodeBlockContent>
    </CodeBlock>
  ),
}
