---
title: State component
description: "State machine visualisation component using Mermaid flowcharts to display system states and transitions."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# State component

A state component displays the current state of a system as a [Mermaid flowchart](https://mermaid.js.org/syntax/flowchart.html).
The flowchart shows the states, the transitions between them, and the active state.

<figure markdown>
![A state machine flowchart in which the active state is highlighted](../../images/state.png)
<figcaption>State component showing state machine visualisation with Mermaid flowchart</figcaption>
</figure>

Use a state component to show a state machine, a process flow, or the status of a complex system as a diagram.
Use a [Caption](Caption.md) or a [Lamp](Lamp.md) when you need to show only the name or the health of the current state.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `model` | string | Yes | None | Mermaid flowchart definition that lists the states and the transitions between them. Until you set a model, the component shows that no model is available |
| `value` | string | No | None | Identifier of the active state, which the diagram highlights. The identifier must match a node identifier in `model`, for example `IDLE` for the node `IDLE(Idle)` |
| `bind` | array | No | None | [Data binding](../../Data_Binding/index.md). Bind a tag to the `value` target to drive the highlighted state. The component handles only the `value` target |

Profinity accepts `id`, `class`, `label`, `enabled`, and `visible` but ignores them.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

The bound tag supplies the name of the current state, which must match one of the node identifiers in `model`, such as `IDLE`:

``` yaml
dashboard:
  items:
    - row:
        items:
          - state:
              model: |
                flowchart LR
                  ERROR(Error)
                  IDLE(Idle)
                  ENABLE(Enable)
                  DISCOVERY(Discovery)
                  MEASURE(Measure)
                  PRECHARGE(Precharge)
                  RUN(Run)
                  IDLE --> ENABLE
                  IDLE --> DISCOVERY
                  ENABLE --> MEASURE
                  MEASURE --> PRECHARGE
                  PRECHARGE --> RUN
              bind:
                - target: value
                  source: /Prohelion BMU/Properties/State/Controller/CurrentStateName
                  toType: string
```
