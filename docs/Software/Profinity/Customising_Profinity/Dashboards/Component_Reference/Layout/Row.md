---
title: Row component
description: "Reference for the Row dashboard component: a layout container that arranges components vertically or horizontally, with its parameters and an example."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Row component
A row is a layout container that holds several components and arranges them vertically or horizontally.
Rows are the basic building blocks of dashboard layout.

<figure markdown>
![A row holding a BATTERY EVENTS grid of lamps on the left and a BATTERY STATE diagram on the right, with the current state highlighted.](../../images/row.png)
<figcaption>A row on the Prohelion BMU dashboard in the Example Profile, holding the BATTERY EVENTS lamps beside the BATTERY STATE diagram. The YAML example on this page places lamps and a readout in a row</figcaption>
</figure>

## When to use

A row divides a dashboard into logical sections and sets the direction in which the components of a section are laid out.
A row stacks its items vertically unless `direction` is set to `horizontal`, so set `direction: horizontal` to place items side by side.
Use a [Group](Group.md) when a set of related components needs a shared `width`, because a row takes a `height` rather than a width.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `id` | string | No | None | Set as the `id` attribute of the row element |
| `class` | string | No | None | CSS class added to the row, alongside the horizontal or vertical layout class |
| `direction` | string | No | `vertical` | Layout direction, `vertical` or `horizontal`. Items are stacked from top to bottom unless the value is `horizontal` |
| `height` | string | No | None | Height in CSS format, for example `100px`, `50vh` or `auto`, applied directly to the row |
| `minHeight` | string | No | None | Minimum height in CSS format. The row grows with its content and stays at or above this value. The value sets a floor only, so the row is as tall as its content or this value, whichever is taller |
| `distributeChildren` | boolean | No | `false` | When the row holds several stacked [Panels](Panels.md) grids, shares the height of the row evenly between them instead of letting each grid size to its own content |
| `items` | array | No | None | Components displayed in the row |

The `distributeChildren` setting takes effect only when a `height` or `minHeight` is set on the row itself.
A height on a parent of the row does not count.

## Padding and background

A row has no padding and no background of its own.
Set `class: padded-section` to add section padding, and `class: shaded-section` to give the row a grey background.
Use both, `class: padded-section shaded-section`, to frame a set of panels or charts as one shaded section of the dashboard.
Dashboards saved with the earlier class name `trunkpadded` keep both.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md). The example starts with a `dashboard:` key, so pasting it replaces the whole dashboard in the **YAML** tab.

``` yaml
dashboard:
  items:
    - row:
        id: "status-row"
        class: "status-container"
        direction: "horizontal"
        height: "auto"
        items:
          - lamps:
              items:
                - lampgroup:
                    items:
                      - lamp:
                          color: "green"
                          label: "Online"
                          value: 1
                          enabled: true
          - readouts:
              items:
                - readout:
                    label: "Temperature"
                    value: 25.5
                    unit: "°C"
```
