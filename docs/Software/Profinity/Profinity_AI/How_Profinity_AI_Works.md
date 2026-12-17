---
title: How Profinity AI uses your profile
description: "Understand what Profinity AI can see in a running system and how it turns context from the whole profile into a diagnosis."
type: concept
owner: Documentation
last_reviewed: 2026-10-28
---

# How Profinity AI uses your profile

Profinity AI gives AI the context of a running Profinity system, so it can work across devices rather than one signal at a time.
[AI Chat](./AI_Chat.md) and [AI Skills](./AI_Skills/index.md) both draw on that context.

<figure markdown>
![Profinity AI gathers context from the whole profile (devices, alerts, documentation and history), correlates signals across devices, matches alerts to documentation, and proposes a likely root cause with supporting evidence](../images/diagram-ai-diagnostics.png)
<figcaption>Context in, cross-system diagnosis out</figcaption>
</figure>

## What Profinity AI can see

Profinity AI connects to your running system and draws on four kinds of context:

- Live data: every component in the [profile](../Administration/Profiles.md) and its tags, with current values and data quality.
- Rules and alerts: the alert rules you have defined, the alerts that are active, and the alert history.
- History and trends: long-term values from the historian, not just the latest reading.
- Documentation: manuals, procedures, and how-to material from docs.prohelion.com.

Live data, rules, alerts, and history reach the assistant through the [MCP Server](./MCP_Server/index.md), which is read-only.
Profinity AI cannot change tags, alerts, or configuration through it.
Profinity AI sees only what the signed-in user can already see in Profinity.
Its answers include only the tags and alerts you have permission to view.

An administrator can also switch on web search for the Claude, OpenAI, and OpenRouter providers.
Web search lets the assistant look beyond the documentation.
Profinity sends questions and tool results to the configured AI provider, so refer to [AI Chat](./AI_Chat.md) before you discuss sensitive data.

## From context to diagnosis

With that context in one place, Profinity AI can do these things:

- Gather context from the whole profile.
- Correlate signals across devices.
- Match alerts to the relevant documentation.
- Compare current readings against history and trends.
- Propose a likely root cause and next steps, with the evidence it used.

Profinity AI can therefore answer a question such as "Why is Pump 3 running hot?" from the alert, the neighbouring devices, the cooling system, and the service manual together.

## Choose how to use it

AI Chat answers questions, and AI Skills helps you build things.
An [AI Technician](./AI_Technicians/index.md) asks the same kind of question on a schedule or after an alert, without anyone at the screen.
It publishes its answer as tags that alert rules can use.
You can also pair AI Skills with the Model Context Protocol (MCP) server and use your own AI tool for the same questions.
Users need the **Profinity AI** permission to open AI Chat, and the built-in **Administrators** role has it by default.
[Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md) lists the **Profinity AI** and **MCP integration** permissions.
