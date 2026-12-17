---
title: Footer component
description: "Reference for the Footer dashboard component: the bar at the bottom of a dashboard, its parameters and how to show or hide it with a binding."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Footer component
The footer is the bar at the bottom of a dashboard.
The web interface displays the bar, and a [data binding](../../Data_Binding/index.md) can show and hide it.
The web interface ignores the content of the `menu` parameter.

<figure markdown>
![A plain light grey bar with rounded lower corners, spanning the full width of the dashboard.](../../images/footer.png)
<figcaption>Footer bar</figcaption>
</figure>

## When to use

Use the footer to show or hide the bar at the bottom of a dashboard from a data binding.
Do not use it for navigation links, help links, or actions, because the web interface does not display `menu` items in the footer.
Use the [Titlebar](Titlebar.md) menu or an [Action](../Interactive/Actions.md) component instead.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `visible` | boolean | No | `true` | When `false`, or when bound to `false`, Profinity hides the footer |
| `bind` | array | No | None | Data binding. The `visible` target shows and hides the footer |

Profinity accepts `id`, `class`, and `menu` but ignores them.

A footer that has a `menu` looks the same as one without it, because the web interface hides menu items in the footer.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

``` yaml
dashboard:
  items:
    - footer:
        visible: true
        bind:
          - target: visible
            source: 'DBC/Settings/ShowFooter'
            toType: boolean
```
