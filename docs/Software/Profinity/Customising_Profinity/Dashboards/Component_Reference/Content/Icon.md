---
title: Icon component
description: "Display an icon from the Carbon icon set or the profile images directory."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Icon component

An icon is a single graphic that displays an icon from the [Carbon icon library](https://carbondesignsystem.com/elements/icons/library/) or an image from the `/Profile/Images` directory.

<figure markdown>
![A small black SysProvision icon, a target with a play arrow at its lower right.](../../images/icon.png)
<figcaption>Icon component displaying an icon from the Profile Images directory</figcaption>
</figure>

Use an icon to display a graphic, a status indicator, or another visual element.
Use [Actions](../Interactive/Actions.md) when the icon must be a button.
To put an icon inside another component, use that component's own parameter, such as `image` on an action or `icon` on a [Pill](../Layout/Pill.md).

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `class` | string | No | None | Rarely needed. The component uses the value only when `image` fails to resolve to an icon, and it is not a general styling class |
| `image` | string | Yes | None | Icon name such as `BatteryCharging`, or the filename of an image in the `/Profile/Images` directory. Older names such as `nav_motorcontrollers_active.svg` still resolve, and map to the Carbon icon `SysProvision` |
| `recess` | boolean | No | `false` | When `true`, the icon appears in a recessed (inset) frame at a larger size |
| `bind` | array | No | None | Data binding. The component handles only the `value` target, and limits the value to the range `0` to `1`. The value has no visible effect on an icon drawn from `image` |

Profinity accepts `id`, `label`, `enabled`, and `visible` but ignores them.

The component limits a bound value to the range `0` to `1` after it applies any gain and offset.
A value below 0 becomes 0, and a value above 1 becomes 1.

The component loads a name that matches no known icon as an image file, so a misspelt icon name does not show the icon.
The icon control in the inspector shows **Choose Icon** and lists the Carbon icon names and the images stored in the profile.

## Example

A basic icon with recess turned off:

``` yaml
dashboard:
  items:
    - row:
        items:
          - icon:
              image: SysProvision
              recess: false
```

A Carbon icon by name:

``` yaml
dashboard:
  items:
    - row:
        items:
          - icon:
              image: BatteryCharging
```

An image that is not a known icon is loaded from the `/Profile/Images` directory, where you upload it through the profile's image library. See [Store dashboard files in a profile](../../Store_Dashboard_Files.md#images). For example:

``` yaml
dashboard:
  items:
    - row:
        items:
          - icon:
              image: custom-logo.png
```

Recessed icons appear inset in a larger frame:

``` yaml
dashboard:
  items:
    - row:
        items:
          - icon:
              image: SysProvision
              recess: true
```
