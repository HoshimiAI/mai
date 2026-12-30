"use client"

import * as React from "react"
import { cn } from "cn"

import { buttonVariants, type Button } from "@mai-agent/ui/components/button"

type QuestionnaireItemData = { name: string; required?: boolean }
type QuestionnaireContextValue = {
  items: readonly QuestionnaireItemData[]
  currentIndex: number
  values: Record<string, string>
  setValue: (name: string, value: string) => void
  error: string | null
  setError: (error: string | null) => void
  setCurrentIndex: (index: number) => void
}

const QuestionnaireContext =
  React.createContext<QuestionnaireContextValue | null>(null)

function useQuestionnaire() {
  const context = React.useContext(QuestionnaireContext)
  if (!context)
    throw new Error("Questionnaire components must be inside Questionnaire")
  return context
}

function Questionnaire({
  items = [],
  className,
  onSubmit,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  items?: readonly QuestionnaireItemData[]
  onSubmit?: React.FormEventHandler<HTMLFormElement>
}) {
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [values, setValues] = React.useState<Record<string, string>>({})
  const [error, setError] = React.useState<string | null>(null)
  const value = React.useMemo(
    () => ({
      items,
      currentIndex,
      values,
      setValue: (name: string, nextValue: string) =>
        setValues((current) => ({ ...current, [name]: nextValue })),
      error,
      setError,
      setCurrentIndex,
    }),
    [items, currentIndex, values, error]
  )
  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (event) => {
    const missingIndex = items.findIndex(
      (item) => item.required && !values[item.name]?.trim()
    )
    if (missingIndex !== -1) {
      event.preventDefault()
      setCurrentIndex(missingIndex)
      setError("Please answer this question before submitting.")
      return
    }
    onSubmit?.(event)
  }
  return (
    <QuestionnaireContext.Provider value={value}>
      <form
        data-slot="questionnaire"
        className={cn("flex w-full min-w-0 flex-col gap-4", className)}
        onSubmit={handleSubmit}
        {...props}
      />
    </QuestionnaireContext.Provider>
  )
}

function QuestionnaireProgress({
  className,
  ...props
}: React.ComponentProps<"p">) {
  const { currentIndex, items } = useQuestionnaire()
  return (
    <p
      data-slot="questionnaire-progress"
      className={cn(
        "min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    >
      {items.length ? `${currentIndex + 1} of ${items.length}` : ""}
    </p>
  )
}

function QuestionnaireItem({
  name,
  required,
  className,
  ...props
}: React.ComponentProps<"fieldset"> & { name: string; required?: boolean }) {
  const { items, currentIndex } = useQuestionnaire()
  const index = items.findIndex((item) => item.name === name)
  return (
    <fieldset
      data-slot="questionnaire-item"
      data-question-index={index}
      hidden={index !== currentIndex}
      aria-required={required || undefined}
      className={cn(
        "flex min-w-0 flex-col gap-4 border-0 p-0 outline-none",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireTitle({
  className,
  ...props
}: React.ComponentProps<"legend">) {
  return (
    <legend
      data-slot="questionnaire-title"
      className={cn(
        "font-heading text-base leading-snug font-medium text-pretty",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="questionnaire-description"
      className={cn("text-sm text-pretty text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireChoices({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-choices"
      className={cn(
        "group/questionnaire-choices grid min-w-0 gap-2",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireChoice({
  value,
  children,
  className,
  ...props
}: React.ComponentProps<"label"> & { value: string }) {
  const { items, currentIndex, values, setValue } = useQuestionnaire()
  const name = items[currentIndex]?.name ?? "questionnaire"
  const checked = values[name] === value
  return (
    <label
      data-slot="questionnaire-choice"
      data-checked={checked || undefined}
      className={cn(
        "group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-2.5 rounded-lg border border-input bg-transparent px-3 py-2.5 text-start text-sm transition-colors outline-none select-none hover:bg-muted/50 has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:ring-3 has-[>input:focus-visible]:ring-ring/50 data-checked:border-primary/40 data-checked:bg-muted dark:bg-input/20 dark:data-checked:bg-muted",
        className
      )}
      {...props}
    >
      <input
        data-slot="questionnaire-choice-input"
        className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => setValue(name, event.target.value)}
      />
      <span
        aria-hidden="true"
        data-slot="questionnaire-choice-indicator"
        className="pointer-events-none relative mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-input text-primary-foreground group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary"
      >
        <span className="hidden size-2 rounded-full bg-current group-data-checked/questionnaire-choice:block" />
      </span>
      <span
        data-slot="questionnaire-choice-label"
        className="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug"
      >
        {children}
      </span>
    </label>
  )
}

function QuestionnaireChoiceDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="questionnaire-choice-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

function QuestionnaireInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  const { items, currentIndex, values, setValue } = useQuestionnaire()
  const name = items[currentIndex]?.name ?? "questionnaire"
  return (
    <input
      data-slot="questionnaire-input"
      value={values[name] ?? ""}
      onChange={(event) => setValue(name, event.target.value)}
      className={cn(
        "h-8 min-h-11 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-[color,box-shadow,background-color] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 sm:min-h-0 md:text-sm dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

function QuestionnaireError({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  const { error } = useQuestionnaire()
  return (
    <p
      data-slot="questionnaire-error"
      role="alert"
      className={cn("mt-2 text-sm text-destructive", className)}
      {...props}
    >
      {children ?? error}
    </p>
  )
}

function QuestionnaireActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="questionnaire-actions"
      className={cn(
        "grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-8",
        className
      )}
      {...props}
    />
  )
}

type NavigationButtonProps = React.ComponentProps<"button"> &
  Pick<React.ComponentProps<typeof Button>, "size" | "variant">

function QuestionnairePrevious({
  children = "Previous",
  className,
  size = "default",
  variant = "outline",
  ...props
}: NavigationButtonProps) {
  const { currentIndex, setCurrentIndex, setError } = useQuestionnaire()
  return (
    <button
      type="button"
      data-slot="questionnaire-previous"
      data-size={size}
      data-variant={variant}
      disabled={currentIndex === 0}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0",
        className
      )}
      onClick={() => {
        setError(null)
        setCurrentIndex(Math.max(0, currentIndex - 1))
      }}
      {...props}
    >
      {children}
    </button>
  )
}

function QuestionnaireSkip({
  children = "Skip",
  className,
  size = "default",
  variant = "outline",
  ...props
}: NavigationButtonProps) {
  const { currentIndex, items, setCurrentIndex, setError } = useQuestionnaire()
  return (
    <button
      type="button"
      data-slot="questionnaire-skip"
      data-size={size}
      data-variant={variant}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      onClick={() => {
        setError(null)
        setCurrentIndex(Math.min(items.length - 1, currentIndex + 1))
      }}
      {...props}
    >
      {children}
    </button>
  )
}

function QuestionnaireNext({
  children = "Next",
  className,
  size = "default",
  variant = "default",
  ...props
}: NavigationButtonProps) {
  const { currentIndex, items, values, setCurrentIndex, setError } =
    useQuestionnaire()
  return (
    <button
      type="button"
      data-slot="questionnaire-next"
      data-size={size}
      data-variant={variant}
      disabled={currentIndex >= items.length - 1}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      onClick={() => {
        const item = items[currentIndex]
        if (item?.required && !values[item.name]?.trim()) {
          setError("Please answer this question before continuing.")
          return
        }
        setError(null)
        setCurrentIndex(Math.min(items.length - 1, currentIndex + 1))
      }}
      {...props}
    >
      {children}
    </button>
  )
}

function QuestionnaireSubmit({
  children = "Submit",
  className,
  size = "default",
  variant = "default",
  ...props
}: NavigationButtonProps) {
  const { currentIndex, items } = useQuestionnaire()
  return (
    <button
      type="submit"
      data-slot="questionnaire-submit"
      data-size={size}
      data-variant={variant}
      hidden={currentIndex < items.length - 1}
      className={cn(
        buttonVariants({ size, variant }),
        "col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}

export {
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
}
