# Mai — Project Direction

**Status:** Product direction and working hypotheses, not a claim about the current implementation.

## Product vision

> An assistant that is always present, understands your context, and acts when it matters.

Mai is a personal, always-on AI assistant that works in the background, understands the user's context, and helps manage things with as little user control as practical. It is a **Personal Intelligence Layer** that connects information, tools, and services. AI is at its core for sensing, deciding, preparing work, and acting.

Mai is not primarily a self-hosted ChatGPT clone. Its organizing principle is context and events rather than chat sessions: it can notice events, decide whether they matter, prepare useful work, and learn from user feedback. It must also be able to decide that an event needs no action.

## Product principles

- **Context before chat:** chat is an interface, not the required starting point for every workflow.
- **Useful initiative:** Mai may start work in response to events and goals, while avoiding noise and unnecessary interruptions.
- **One assistant, multiple internal contexts:** the user experiences one Mai; Mai can manage multiple contexts and concurrent tasks behind the scenes.
- **Prepare before acting:** prefer useful analysis and prepared work at first; expand autonomous execution only when permission and feedback are dependable.
- **User control and visibility:** make ongoing activity, prepared tasks, learned memory, connections, and permissions inspectable.
- **Learn from feedback:** use behavior and explicit feedback to improve relevance and preferences.
- **Provider flexibility:** support local and cloud AI providers without coupling the product to one provider.
- **Prove one loop end to end:** establish a reliable foundation with a narrow workflow before broadening integrations and autonomy.

## Core operating loop

Mai should be event- and context-driven rather than requiring a prompt for every task:

1. Receive an event from a connected service or the runtime.
2. Gather relevant personal context and applicable preferences/policies.
3. Assess relevance, urgency, and whether action is warranted.
4. Choose to do nothing, notify, prepare work, or request approval for an action.
5. Present the result and its status to the user.
6. Capture feedback and use it to improve future decisions.

The first end-to-end proving loop is **Email event → understand context → determine relevance → prepare response → notify user → receive feedback → learn preference**.

## Autonomy and permissions

Autonomy capability and user-granted permission are separate concerns. An ability level does not itself grant permission to use it.

| Level | Capability | Example |
| --- | --- | --- |
| L0 — Reactive | Respond to an explicit request | Summarize email when asked |
| L1 — Proactive | Analyze and suggest | Flag an important email |
| L2 — Prepared | Prepare work in advance | Draft an email reply |
| L3 — Approved | Act after user approval | Send a reply after confirmation |
| L4 — Autonomous | Act under an explicit policy | Automatically categorize email |

For the MVP, focus on **L0–L2** and support L3 for selected tools. Consider L4 only after permissions and feedback have proven reliable. Development delegation is a separate concern from Mai's product autonomy; the referenced direction sets development delegation at L0 and requires human approval before merge.

## Product experience and scope

The proposed experience is an **Adaptive Hybrid Session**: one assistant with automatically managed internal context, without requiring users to manually manage sessions in the first version.

| Area | Path | Purpose |
| --- | --- | --- |
| Home | `/` | Talk with Mai and see what needs attention |
| Activity | `/activity` | See what Mai is doing in the background |
| Tasks | `/tasks` | See in-progress, prepared, and approval-pending work |
| Memory | `/memory` | Inspect what Mai has learned |
| Connections | `/connections` | Connect external services |
| Settings | `/settings` | Configure model, permissions, and preferences |
| Admin | `/admin` | Manage the server |

These routes describe a proposed product structure, not confirmed repository state. The visual direction in the source is a minimal Shadcn interface using white and zinc tones.

### Use-case scope

| Use case | Proactive potential | MVP direction |
| --- | --- | --- |
| General AI assistant | — | Include |
| Daily briefing | Yes | Include |
| Email intelligence | Yes | Include |
| Calendar awareness | Yes | Include |
| Reminders and follow-up | Yes | Include |
| Automatic session management | Yes | Include |
| Personal memory | Yes | Include |
| Email draft preparation | Yes | Include |
| Background research | Yes | Later |
| Personal knowledge base / NAS | Yes | Later |
| Slack and Discord intelligence | Yes | Later |
| Autonomous workflows | Yes | Later |
| Mobile context awareness | Yes | Later |
| Location and health context | Yes | Later |

Mobile is not required for the first version. Always-on behavior can first be demonstrated through server-side events from email and calendar integrations.

## Architecture direction

Start with a **modular monolith**. Do not split into microservices or add standalone Redis or a separate vector database for the MVP without evidence that they are needed.

| Layer | Direction |
| --- | --- |
| Runtime | Bun |
| Monorepo | Turborepo |
| Frontend | Next.js |
| UI | Base UI + custom components and Tailwind CSS |
| Backend | Elysia + Eden |
| Database | PostgreSQL |
| Vector search | pgvector when needed |
| Background jobs | Durable jobs backed by PostgreSQL |
| Integrations | MCP + native APIs |
| Deployment | Docker Compose |
| AI providers | Provider-agnostic; local and cloud |

This is the intended architecture, not a verification of what is currently implemented. Keep boundaries modular so integrations, event processing, policy/permissions, memory, and user-facing surfaces can evolve without requiring an early service split.

## Roadmap

The source direction establishes priorities rather than dated milestones. Treat the following as a sequence of validation stages; timing and detailed acceptance criteria remain open.

1. **Foundation:** establish the modular monolith, durable event/job handling, provider abstraction, integration and permission boundaries, and visible activity/task state.
2. **First proof:** deliver the email intelligence loop end to end, including relevance decisions, prepared replies, user notification, and feedback capture.
3. **Personal context:** add calendar awareness, daily briefing, reminders/follow-up, automatic session management, and inspectable personal memory.
4. **Reliability and controlled action:** improve relevance and interruption quality; support approval-gated actions (L3) where appropriate. Evaluate autonomous actions only after policy and feedback are dependable.
5. **Expansion:** consider research, personal knowledge/NAS, Slack/Discord, autonomous workflows, mobile context, location, and health integrations based on evidence and user value.

## Development methodology

Mai is a personal side project. Use **Continuous Kanban + Extreme Programming**, without weekly sprint commitments. Keep the WIP limit at **one active work item**, including work awaiting review.

Use this development loop:

`mai-refine` → `mai-sprint-plan` → `mai-develop` → `mai-review` → `mai-evaluate` → `mai-retro`

Project workflow direction:

- Plane is the project management system.
- GitHub is the source of truth for code.
- `main` is the only permanent branch.
- Require human approval before merging.
- Keep development delegation at L0.

## Success metrics

Measure value delivered without requiring the user to ask, rather than the number of messages sent.

| Metric | What it measures |
| --- | --- |
| Proactive Acceptance Rate | Whether suggestions are judged useful by the user |
| Preparation Utilization | Whether prepared work is actually used |
| Unnecessary Interruption Rate | How often notifications were unnecessary |
| User Intervention Rate | How often the user had to step in and control work |
| Task Success Rate | Whether tasks completed successfully |
| Permission Violation Rate | Actions outside granted permission; target is zero |

Metric definitions, baselines, collection methods, and target thresholds still need to be established.

## Open decisions and hypotheses to validate

- How well can Mai separate important events from noise?
- What kinds of work should Mai prepare without being asked?
- Does persona/preference learning reduce interruptions in practice?
- How reliably can automatic session management preserve relevant context?
- Is the cost of an always-on runtime appropriate for a personal self-hosted server?
- What measurable thresholds should govern expansion from L0–L2 to approved or autonomous actions?
- Which integrations and event sources should be prioritized after the email proof?
- What privacy, retention, and memory controls should be exposed in the first release?

Roadmap, page structure, and MVP scope are directional proposals from the preceding project direction. They have not been checked against the current repository or Plane state and should not be read as proof that the work is already implemented.

## Final direction

**Mai = Always-on Runtime + Personal Context + Proactive Assistance + Controlled Autonomy**

Focus first on one end-to-end loop:

**Email event → understand context → determine relevance → prepare response → notify user → receive feedback → learn preference**

If this loop works well, it gives Mai a reusable foundation for other use cases without redesigning an agent for each one, and makes its value distinct from a conventional chatbot.
