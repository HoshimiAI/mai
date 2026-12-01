import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "./questionnaire.js"
import { Card, CardContent, CardHeader, CardTitle } from "./card.js"

const questions = [
  {
    name: "priority",
    required: true,
    prompt: "What should the team focus on next?",
    description: "Choose a direction for the next product cycle.",
    choices: [
      {
        value: "onboarding",
        label: "Improve onboarding",
        description: "Help new users reach value sooner.",
      },
      {
        value: "collaboration",
        label: "Build collaboration",
        description: "Make it easier to work with a team.",
      },
      { value: "performance", label: "Improve performance" },
    ],
    input: {
      label: "Another priority",
      placeholder: "Describe another priority…",
    },
  },
  {
    name: "timing",
    required: false,
    prompt: "When should this work begin?",
    description: "This question is optional, so it can be skipped.",
    choices: [
      {
        value: "now",
        label: "Now",
        description: "Start in the current cycle.",
      },
      {
        value: "later",
        label: "Later",
        description: "Plan it for a future cycle.",
      },
    ],
  },
] as const

const meta = {
  title: "Components/Questionnaire",
  component: Questionnaire,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Questionnaire>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Plan the next product cycle</CardTitle>
      </CardHeader>
      <CardContent>
        <Questionnaire
          items={questions}
          onSubmit={(event) => event.preventDefault()}
        >
          <QuestionnaireProgress />
          {questions.map((question) => (
            <QuestionnaireItem
              key={question.name}
              name={question.name}
              required={question.required}
            >
              <QuestionnaireTitle>{question.prompt}</QuestionnaireTitle>
              <QuestionnaireDescription>
                {question.description}
              </QuestionnaireDescription>
              <QuestionnaireChoices>
                {question.choices.map((choice) => (
                  <QuestionnaireChoice key={choice.value} value={choice.value}>
                    <span className="font-medium">{choice.label}</span>
                    {"description" in choice && (
                      <QuestionnaireChoiceDescription>
                        {choice.description}
                      </QuestionnaireChoiceDescription>
                    )}
                  </QuestionnaireChoice>
                ))}
                {"input" in question && (
                  <QuestionnaireInput
                    aria-label={question.input.label}
                    placeholder={question.input.placeholder}
                  />
                )}
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
          ))}
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireSkip />
            <QuestionnaireNext />
            <QuestionnaireSubmit>Save priorities</QuestionnaireSubmit>
          </QuestionnaireActions>
        </Questionnaire>
      </CardContent>
    </Card>
  ),
}
