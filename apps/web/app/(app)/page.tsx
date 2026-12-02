import { Chat } from "@/components/chat"

const tasks = [
  { title: "Review homepage wireframes", project: "Website refresh", done: false },
  { title: "Write launch email draft", project: "Spring campaign", done: false },
]

export default function AppPage() {
  return (
    <div id="today" className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-10">
        <p className="mb-2 text-sm text-muted-foreground">Wednesday, December 2</p>
        <h1 className="text-3xl font-semibold tracking-tight">Good morning, Alex</h1>
        <p className="mt-2 text-muted-foreground">You have 2 meetings today. I've prepared two things for you.</p>
      </div>

      <Chat />

      
      <section aria-labelledby="tasks-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="tasks-heading" className="font-medium">Prepared for you</h2>
          <span className="text-sm text-muted-foreground">2 tasks</span>
        </div>
        <div className="divide-y rounded-xl border">
          {tasks.map((task) => (
            <div key={task.title} className="flex items-center gap-3 px-4 py-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{task.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{task.project}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      

      
    </div>
  )
}
