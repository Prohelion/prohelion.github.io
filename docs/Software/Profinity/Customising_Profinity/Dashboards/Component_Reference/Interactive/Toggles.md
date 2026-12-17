---
title: Toggles component
description: "Add an on/off switch that runs an action when clicked and shows whether a feature is on or off from bound data."
type: reference
owner: Documentation
last_reviewed: 2026-10-28
---

# Toggles component
A toggle is an on/off switch that runs an action each time the user selects it, while [data binding](../../Data_Binding/index.md) shows whether the feature is currently on or off.

<figure markdown>
![A single toggle switch set to ON, with green text on a dark background.](../../images/toggles.png)
<figcaption>Toggles component displaying switch controls for enabling or disabling features</figcaption>
</figure>

Use a toggle for feature switches, enable and disable controls, and any action that alternates between two states.
Use an [Action](Actions.md) for a one-way command such as a refresh.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `class` | string | No | None | CSS classes added to the toggle |
| `label` | string | Yes | None | Two captions separated by a vertical bar, written as `ON|OFF`. The text before the bar is shown at the left of the switch and the text after it at the right |
| `action` | object | Yes | None | Action invocation that the toggle submits when the user selects it. Refer to [Toggle action invocation](../Images_and_Models/Overlay_Elements.md#toggle-action-invocation) |
| `value` | object | No | None | Payload posted with the action request |
| `enabled` | boolean | No | `true` | Whether the user can select the toggle. Bind it with the `enabled` target |
| `bind` | array | No | None | Data binding. The toggle handles the `enabled` and `classes` targets |

Profinity accepts `id` and `visible` but ignores them.

A toggle needs a binding on its `classes` target to show whether the feature is on or off.
Bind the `classes` target to a boolean, and map `true` to `on` and `false` to `off`.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

``` yaml
dashboard:
  items:
    - row:
        items:
          - toggle:
              label: "ON|OFF"
              action:
                invoke: Component
                actionId: "Auto Refresh"
              bind:
                - target: classes
                  source: 'Properties/AutoRefreshActive'
                  toType: boolean
                  mapToText:
                    falseValue: off
                    trueValue: on
```
