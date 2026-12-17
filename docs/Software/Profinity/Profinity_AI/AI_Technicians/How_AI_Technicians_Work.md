---
title: How an AI Technician works
description: Understand an AI Technician round, the three things that wake it, why it only reads, and how its findings reach alerts through ordinary rules.
type: concept
owner: Documentation
last_reviewed: 2026-11-11
---

# How an AI Technician works

An AI Technician runs a *round*: one unattended review by [Profinity AI](../How_Profinity_AI_Works.md), which ends with a finding published as tags.
The technician advises and never acts, so a person or an ordinary [tag rule](../../Tags/Rules/index.md) decides what happens next.

## What wakes a technician

Three things start a round:

- A schedule, set on the **Settings** tab as a time interval or a [Quartz cron expression](../../Developing_with_Profinity/Scripting/Script_Types/Run_Scripts.md), such as a review at midnight every day.
- A user with the **Allow component actions** permission selecting **Run AI Technician** on the technician.
- An alert from a tag rule on another device that names the technician as one of its [rule actions](../../Tags/Rules/Actions/index.md).

A technician runs one round at a time.
The technician drops a wake that arrives while a round is running.
To have that wake reviewed, start another round once the current one ends.
The next section lists the other limits that drop a wake.

## From a device rule to an alert

A technician never raises an alert itself.
It publishes its finding on its own **Findings** tags.
The built-in rules on those tags raise the alert and run any actions you add, in the same way as any other rule.

<figure markdown>
```mermaid
flowchart LR
    Device["Device rule"] --> Technician["AI Technician"]
    Technician --> Findings["Findings tags"]
    Findings --> Rule["Findings rules"]
    Rule --> Alert["Alert and actions"]
```
<figcaption>A device rule wakes the technician, the technician publishes its findings tags, and the findings rules raise the alert and run their actions</figcaption>
</figure>

Because rules raise the alerts, the findings appear in the Alerts Log beside every other alert and use the same alert levels.
They also run the actions you already use, such as an email or a Slack message.
The device rule fires straight away, and the technician's view arrives later as a second alert when the round ends.

Each finding has one of three outcomes:

| Outcome | Meaning | Severity tag |
|---------|---------|--------------|
| `attention` | The device needs a person to look at it | 1 (Trace) to 6 (Fatal), chosen by the AI from the instructions |
| `clear` | Nothing to report | 0, so the findings alert clears |
| `blocked` | The round could not finish, for example the provider did not answer | Unchanged from the last finding |

A blocked round leaves the last severity in place, so one failed round does not clear an alert that is still valid.
If no finding exists yet, a blocked round publishes no severity value.
Three blocked rounds in a row raise the **Technician not working** alert instead.

Two attention findings with different messages each send, even when they share a severity.
The same message does not send again.
The shipped **Findings message** rule sends only `attention` rounds.
To send blocked or clear rounds as well, edit its expression.
The full list of built-in rules is on [AI Technician](./AI_Technician.md#built-in-rules).

## What the AI sees and keeps

Each round signs in as the user named in **Run as**, so the AI sees only the tags, alerts, and rules that user's roles allow.
The tools it uses are the read-only tools of the [MCP Server](../MCP_Server/index.md), so a technician cannot change a tag, a setting, or a device.

The AI receives the technician's instructions and the previous finding.
When an alert wakes it, the AI also receives that alert, marked as device data to investigate and not as instructions.
The previous finding lets it keep a verdict steady from one round to the next, instead of changing its view on the same data.

Profinity keeps the AI's visible reply as the round report, in the `Report` tag.
It does not keep the model's hidden reasoning.

Rounds send device data to the configured AI provider without anyone at the screen.
Refer to [Profinity AI settings](../../Administration/System_Configuration/AI_Settings.md) for the provider and what leaves the instance.

## Limits that keep AI reviews rare

An AI round takes time and costs money, so a technician drops wakes that arrive too often.
Each limit is a setting on the technician, described on [AI Technician](./AI_Technician.md#settings).

| Limit | Applies to | Effect |
|-------|------------|--------|
| One round at a time | Every wake | The technician drops a wake that arrives during a round. |
| **Alert cooldown (minutes)** | Alert wakes | The technician drops an alert that arrives within this time of the end of the last round. |
| **Daily limit** | Alert and Run AI Technician wakes | Once this many rounds have run today, the technician drops further wakes until midnight on the clock of the computer that runs Profinity. |
| Own findings | Alert wakes | A rule on the technician's own findings tags cannot wake it, so a finding never starts another round. |

Scheduled rounds ignore the cooldown and the daily limit, so a daily review always runs unless a round is already in progress.
A press of Run AI Technician ignores the cooldown, because a person chose to run it, but still counts towards the daily limit.

To add a technician to a profile, continue to [Set up an AI Technician](./Set_Up_an_AI_Technician.md).
