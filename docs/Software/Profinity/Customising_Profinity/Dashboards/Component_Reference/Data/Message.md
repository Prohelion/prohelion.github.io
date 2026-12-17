---
title: Message component
description: "Show a one-line message with an icon, title and text on a dashboard, coloured by level, from fixed text or from tags."
type: reference
owner: Documentation
last_reviewed: 2026-12-17
---

# Message component

A message is a single line on a dashboard with an icon, a title and some text, coloured to show how serious it is.
The title, text, level and icon can each be fixed in the dashboard or follow a [data binding](../../Data_Binding/index.md), so a message can be a notice that never changes or one that follows a pump, a charger or a rule.

The charger dashboards use a message at the foot of the Charger Status panel, where it says what the charger is doing, such as `Ready - Charger is ready.`

Use a message for a status that needs words, such as `Charging - Charging at 12.0A • 54.0V` or `Pump 2 fault - Check the inlet valve`.
Use a [Caption](Caption.md) for a line of plain text without an icon or level, and a [Lamp](Lamp.md) for a status that a colour alone can show.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `title` | string | No | None | Bold lead-in shown before the text, joined to it with a dash. Can be bound with the `title` target |
| `text` | string | No | None | The message itself. Can be bound with the `text` target |
| `level` | string | No | `info` | How serious the message is: `info`, `warning` or `error`. It sets the colour and the default icon. Can be bound with the `level` target |
| `icon` | string | No | The icon for the level | A [Carbon icon](https://carbondesignsystem.com/elements/icons/library/) name such as `BatteryCharging`, or the filename of an image in the `/Profile/Images` directory. Can be bound with the `icon` target |
| `class` | string | No | None | Extra CSS class names added to the message |
| `bind` | array | No | None | Data binding. The `title`, `text`, `level` and `icon` targets are handled |

When no `icon` is set, the message uses an information, warning or error icon to match its level.
A `level` other than the three listed is shown as `info`.

The message draws nothing when it has neither a title nor text, so a bound message that has no data yet stays hidden.
The line wraps onto the next line on a narrow screen instead of being cut off.

## Where a message can go

A message goes in a row or directly in a panel, and it can be the last item in a panel.
When a panel ends with a message, the panel fills the height of its column and the message sits at the bottom, level with the foot of the panel beside it.

## Example

Enter the examples in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

This example shows a fixed notice.

``` yaml
dashboard:
  items:
    - row:
        items:
          - message:
              title: Maintenance
              text: The cooling pumps are being serviced until 5 pm.
              level: warning
```

This example follows a tag. The `level` binding turns a true or false value into a level name, and the `text` binding turns the same value into words.

``` yaml
dashboard:
  items:
    - row:
        items:
          - message:
              title: Bus current
              bind:
                - target: text
                  source: 'DBC/Status/LimitBusCurrent'
                  toType: boolean
                  mapToText:
                    trueValue: The controller is limiting current.
                    falseValue: Current is not limited.
                - target: level
                  source: 'DBC/Status/LimitBusCurrent'
                  toType: boolean
                  mapToText:
                    trueValue: warning
                    falseValue: info
```

The `mapToText` binding property converts the boolean value into the text and the level name.
The [Text mapping](../../Data_Binding/Transform_and_Map_Values.md#text-mapping) section describes the property.
