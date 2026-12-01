import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "./input.js"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "./field.js"

const meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
} satisfies Meta<typeof Field>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Account details</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="field-email">Work email</FieldLabel>
          <Input id="field-email" type="email" placeholder="you@company.com" />
          <FieldDescription>
            We’ll use this address for account notifications.
          </FieldDescription>
        </Field>
        <Field data-invalid="true">
          <FieldLabel htmlFor="field-team">Team name</FieldLabel>
          <Input id="field-team" aria-invalid="true" defaultValue="" />
          <FieldError
            errors={[{ message: "Enter a team name to continue." }]}
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
}
