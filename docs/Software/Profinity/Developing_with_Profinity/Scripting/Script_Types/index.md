---
title: Script types
description: "Choose between the seven Profinity script modes, including the shape a Custom Component script uses."
type: reference
owner: Documentation
last_reviewed: 2026-10-28
---

# Script types

Profinity supports seven script modes, each with its own trigger and execution context.
The **Script mode** setting selects the mode on a **CSharp Script**, **Python Script** or **Lua Script** component:

- Run on demand
- Run on receipt of CAN message
- Run on tag change
- Run on time interval
- Run on CRON schedule
- Run as service

The seventh mode, Run on alert, belongs to the **CSharp Rule Action Script**, **Python Rule Action Script** and **Lua Rule Action Script** components in the **Rule Actions** group, which offer no other mode.

This page explains the differences between the modes and when to use each one.
A [Custom Component](../../Custom_Components/index.md) main script is a service script, and a firmware load, save, or action script runs once.

<figure markdown>
![The Script Mode drop-down in the script component settings, listing Run On Demand, Run On Receipt of CAN Message, Run On Tag Change, Run On Alert, Run On Time Interval, Run On CRON Schedule and Run as Service](../../../images/script_run_modes.png)
<figcaption>Script Mode Selection and Configuration in the Profinity UI</figcaption>
</figure>

## Choosing a mode

| Script type | Mode | Use it for |
|-------------|------|------------|
| [Run Script](./Run_Scripts.md) | Run on demand | Short jobs that need little state, such as one-time operations, testing, and troubleshooting. The operator starts the script. |
| [Run Script](./Run_Scripts.md) | Run on time interval | Work that starts at a fixed interval, for example every 5 minutes or every hour. |
| [Run Script](./Run_Scripts.md) | Run on CRON schedule | Time-of-day, weekly, and monthly work. The script starts from a [Quartz cron expression](./Run_Scripts.md#settings). |
| [Receive Script](./Receive_Scripts.md) | Run on receipt of CAN message | Answering a packet with a reply message. The script runs each time a matching CAN packet arrives. |
| [Service Script](./Service_Scripts.md) | Run as service | Continuous monitoring and other work that runs for a long time. The script implements a full lifecycle (start, stop, pause, and continue). |
| [Tag Change Script](./Tag_Change_Scripts.md) | Run on tag change | Computed tags, reacting to another component's output and chained automation without polling. The script runs each time a watched tag changes. |
| [Rule Script](./Rule_Scripts.md) | Run on alert, on a Rule Action Script | Notifications and side effects beyond the built-in rule actions. The script runs when a rule names it as an action. |

Use a Service Script for continuous monitoring or real-time responses, and a Run Script for one-off or manual tasks.
Keep a Receive, Tag Change, or Rule Script handler short, because **Trigger overlap** decides what happens to a new event that arrives while it is still running.
A threshold rule can start more than one of those events in one evaluation.
A rule script that must run the action for every step, including the step the value lands on, uses **Queue**, as described under [Trigger overlap](./Rule_Scripts.md#trigger-overlap).

## Custom Component scripts

A Custom Component script is a file named on the component.
**Script mode** applies to a script component. A Custom Component main script has no **Script mode** setting, and it always runs as a service script.

| Script | Runs as |
|--------|---------|
| Main script | [Service scripts](./Service_Scripts.md), started by **Auto start main script** or **Connect / Disconnect** |
| `toggle` in `actions.yaml` | Service script |
| `button` in `actions.yaml` | Once, when the user chooses the menu item |
| `loadScript` in `firmware.yaml` | Once, on a firmware load |
| `saveScript` in `firmware.yaml` | Once, on a firmware save |
| An entry under `actions` in `firmware.yaml` | Once, with an action context |

Profinity sets `Profinity.Action` only for an entry under `actions`.
Which values each script reads or writes is on [Component and firmware settings](../Script_Operations/Settings.md).

For the settings map layout, refer to [Settings](../../Custom_Components/Settings.md).
For the firmware map layout, refer to [Firmware maps](../../Custom_Components/Firmware_Maps.md).
For `firmware.yaml`, refer to [Firmware actions](../../Custom_Components/Firmware_Actions.md).
For the action object, refer to [Action context](../Script_Operations/Action.md).

## Script settings

Each script component has the following settings, in the **Script settings**, **Script schedule**, **Device settings**, and **Tag change settings** sections of its **Settings** tab.
The schedule, receive, and tag change settings appear only for the mode that uses them.

<figure markdown>
![The settings of a CSharp Script component with Script mode set to Run on tag change, showing Auto start script, Log script output, and Trigger overlap under Script settings, Maximum run time (seconds) under Script schedule, and Tag paths under Tag change settings.](../../../images/script-tag-change-settings.png)
<figcaption>Script component settings in Run on tag change mode</figcaption>
</figure>

| Setting | Type | Default | Applies to | Meaning |
|---------|------|---------|------------|---------|
| **Script mode** | Choice | Run on demand | All | The mode the script runs in. A Rule Action Script offers only Run on alert, and the other script components do not offer it |
| **Auto start script** | On or off | Off | All | Starts the script automatically when the component loads: it starts a service, receiver, or watcher, runs an On Demand script once, and arms a scheduled script. Off by default |
| **Log script output** | On or off | Off | All | Writes the script's console output to the script log. Off by default |
| **Trigger overlap** | Choice | Drop | Run on receipt of CAN message, Run on tag change, Run on alert | What happens to an event that arrives while the handler is still running. **Drop** (the default) discards it, and **Queue** keeps a short backlog and runs it afterwards |
| **Queue depth** | Whole number | 8 | Trigger overlap set to **Queue** | How many events may wait, from 1 to 100, with a default of 8. Profinity drops further events |
| **Time interval** and **Time interval unit** | Time and Choice | Empty, and Seconds | Run on time interval | How often the script runs, in seconds, minutes, hours, or days |
| **Cron schedule** | Text | Empty | Run on CRON schedule | The cron expression that decides when the script runs, as described in [Run scripts](./Run_Scripts.md) |
| **Maximum run time (seconds)** | Time (seconds) | Empty (no limit) | All | The time one run may take before Profinity cancels it. Blank means no limit. Trigger handlers stop only when the script checks `Profinity.ScriptCancelled` |
| **Base address**, **Address range** and **Milliseconds valid** | Whole number and Time (ms) | 0, 0 and 5000 | Run on receipt of CAN message | The CAN addresses the script receives, as unsigned 32-bit numbers in hexadecimal, and how long traffic from the device counts as valid |
| **Tag paths** and **Collections** | Text | Empty | Run on tag change | The tags and tag collections that trigger the script |

**Milliseconds valid** defaults to 5000 and accepts -1 to 60000.
A value of -1 means traffic never expires.

## Keeping scripts healthy

A script runs inside the Profinity engine, so a loop, lock, or open connection that is never released slows every other component.
Review a script whenever Profinity performs badly while that script is running.

!!! info "Scripts run inside Profinity"
    Inefficient code, leaked memory or leaked resources run inside the Profinity engine and affect it directly.

Keep each script short, release anything it opens when the script stops, and set **Maximum run time (seconds)** on any script that could stall.
A Tag Change, Receive, or Rule Script handler stops at **Maximum run time (seconds)** only when the script checks `Profinity.ScriptCancelled`, so check it regularly in a long handler.
Write a failure to the error output, which always reaches the Profinity log, so that you can trace a failed scheduled run afterwards.
Refer to [Console](../Script_Operations/Console.md) for the call in each language.

Switch **Log script output** on while you develop the script.
For event-driven scripts, use **Queue** with a small **Queue depth** when every event matters, and **Drop** when only the newest state matters.

State follows the same rule.
Use `State` for values that belong to one script.
Use `GlobalState` only for values that more than one script shares.

Remove a value once nothing needs it.
Refer to [State](../Script_Operations/State.md) for how each scope behaves.
The handler rules for each type are on [Receive scripts](./Receive_Scripts.md), [Tag Change scripts](./Tag_Change_Scripts.md), and [Service scripts](./Service_Scripts.md).
