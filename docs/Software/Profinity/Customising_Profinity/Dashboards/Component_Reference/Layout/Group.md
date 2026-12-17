---
title: Group component
description: "Reference for the Group dashboard component: a container that arranges related components horizontally or vertically, with its parameters and examples."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Group component
A group is a container that keeps related components together, side by side or from top to bottom, inside a row or a panel.
Groups create visual and logical groupings that keep a dashboard organised and easier to read.

## When to use

Use a group to keep related data displays together as one section and to give them a shared `width`.
A group stacks its items vertically unless you set `direction` to `horizontal`.
Use a [Row](Row.md) when the section needs a `height` instead of a width.
A row also suits a whole band of the dashboard rather than a part of one.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `id` | string | No | None | Set as the `id` attribute of the group element |
| `class` | string | No | None | CSS class added to the group, alongside the horizontal or vertical layout class |
| `width` | string | No | None | Width in CSS format, for example `100px`, `50%`, or `auto` |
| `direction` | string | No | `vertical` | Layout direction, `vertical` or `horizontal`. The group stacks items from top to bottom unless the value is `horizontal` |
| `items` | array | Yes | None | Components displayed in the group |

## Example

Enter the examples in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

A horizontal group arranges its components side by side.
This example shows a horizontal group containing an icon and HTML content.

<figure markdown>
![A battery icon in a recessed frame on the left, with the heading Battery Status and the line Current battery state of charge and voltage information beside it.](../../images/group_horizontal.png)
<figcaption>Horizontal group</figcaption>
</figure>

``` yaml
dashboard:
  items:
    - row:
        items:
          - group:
              direction: horizontal
              items:
                - icon:
                    image: nav_battery_active.svg
                    recess: true
                - html:
                    content: |
                      <div style="padding-left: 1rem;">
                        <div class="info-box__header">Battery Status</div>
                        <div class="info-box__content">
                          <p>Current battery state of charge and voltage information.</p>
                        </div>
                      </div>
```

A vertical group stacks its components from top to bottom.

<figure markdown>
![A battery icon at the top, with the blue heading Battery Status and the line Current battery state of charge and voltage information below it.](../../images/group_vertical.png)
<figcaption>Vertical group</figcaption>
</figure>

``` yaml
dashboard:
  items:
    - row:
        items:
          - group:
              class: "sensor-panel"
              direction: "vertical"
              items:
                - readouts:
                    items:
                      - readout:
                          label: "Pressure"
                          value: 1013.25
                          unit: "hPa"
                          precision: 2
                - chart:
                    type: "line"
                    start: "-10m"
                    value:
                      labels: ["00:00", "06:00", "12:00", "18:00"]
                      datasets:
                        - label: "Pressure Trend"
                          data: [1010, 1012, 1015, 1013]
```

The `width` of a group controls its horizontal footprint in rows and in panel content.

``` yaml
dashboard:
  items:
    - row:
        direction: "horizontal"
        items:
          - group:
              width: "40%"
              direction: "vertical"
              items:
                - readouts:
                    items:
                      - readout:
                          label: "Pressure"
                          value: 1013.25
                          unit: "hPa"
                - html:
                    content: "<p>Summary details</p>"
          - group:
              width: "60%"
              direction: "vertical"
              items:
                - chart:
                    type: "line"
                    start: "-10m"
                    value:
                      labels: ["00:00", "06:00", "12:00", "18:00"]
                      datasets:
                        - label: "Pressure Trend"
                          data: [1010, 1012, 1015, 1013]
```
