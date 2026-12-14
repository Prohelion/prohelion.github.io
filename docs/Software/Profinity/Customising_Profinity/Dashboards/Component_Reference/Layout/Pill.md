---
title: Pill component
description: "Reference for the Pill dashboard component: a compact status display with an icon and grouped values, with its parameters and an example."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Pill component
A pill is a compact status display that shows several related values, arranged in groups, beside an icon at the left.
It suits component status and key metrics.

<figure markdown>
![A rounded box with a battery icon on the left, then groups of readings for battery voltage, current, state of charge, and the lowest and highest cell voltages and temperatures.](../../images/pill.png)
<figcaption>The battery pill on the Prohelion BMU dashboard in the Example Profile, with an icon and groups of values. The YAML example on this page builds a motor controller pill in the same way</figcaption>
</figure>

Use a pill for component status and key metrics, where several related values sit beside one icon.
Use [Readouts](../Data/Readouts.md) when the values need no icon or grouping.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `class` | string | No | None | CSS class added to the pill element |
| `title` | string | No | None | Heading at the top of the pill, before the icon and groups |
| `icon` | object | No | None | Icon shown at the left of the pill. When omitted, the icon area is left empty |
| `items` | array | Yes | None | Array of pill groups, laid out horizontally in order |

`id` is accepted but has no effect.

### Icon parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `image` | string | No | None | Icon name such as `BatteryCharging`, an icon filename such as `nav_battery_active.svg`, or an image filename from the `/Profile/images` directory. Refer to [Icon component](../Content/Icon.md) for the icon names |
| `recess` | boolean | No | `false` | When `true`, the icon is displayed in a recessed frame at a larger size |
| `value` | number | No | None | State of the icon between `0` and `1`. The value only affects icons that change with state, and has no visible effect on an icon drawn from `image` |
| `bind` | array | No | None | Data binding for the icon. Only the `value` target is handled |

### Pill group parameters

Each item in the pill's `items` must contain a `pillgroup` object with:

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `items` | array | Yes | None | Array of value items |

`id` and `class` are accepted but have no effect.

### Pill item parameters

Each item in the pill group's `items` must contain a `value` object, which is a pill item, with:

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `label` | string | No | None | Caption shown beside the value. The caption can be bound with the `label` target |
| `value` | number or string | No | None | Static value. When no data is available, the pill shows `--` and the item is displayed as stale |
| `unit` | string | No | None | Unit appended after a numeric value. The unit can be bound with the `unit` target |
| `precision` | number | No | None | Number of decimal places for numeric values |
| `dotColor` | string | No | None | Shows a status dot beside the value. Use `success`, `warning` or `error` for the dashboard theme colours, or any CSS colour value |
| `hyperlink` | string | No | None | When set, the value is displayed as a link. A path that starts with `Profile/` resolves against the Profinity server |
| `openHyperLinkInNewWindow` | boolean | No | `false` | When `true` and `hyperlink` is set, the link opens in a new browser tab. The parameter takes effect only when `hyperlink` is set |
| `bind` | array | No | None | [Data binding](../../Data_Binding/index.md) for the item. The `value`, `label` and `unit` targets are handled, and `enabled` and `visible` bindings are ignored |

`enabled` and `visible` are accepted but have no effect, because pill items are always displayed normally.

The status dot is hidden when `hyperlink` is set.
Give the item a `label` as well as a `dotColor`, because colour alone does not state the status.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

This example shows a motor controller pill with an icon and two pill groups of values.

``` yaml
dashboard:
  items:
    - row:
        items:
          - pill:
              title: MOTOR CONTROLLER
              icon:
                image: nav_motorcontrollers_active.svg
                recess: false
                value: 0
              items:
                - pillgroup:
                    items:
                      - value:
                          label: BUS VOLTAGE
                          unit: V
                          precision: 1
                          bind:
                            - target: value
                              source: 'DBC/BusMeasurement/BusVoltage'
                      - value:
                          label: BUS CURRENT
                          unit: A
                          precision: 1
                          bind:
                            - target: value
                              source: 'DBC/BusMeasurement/BusCurrent'
                - pillgroup:
                    items:
                      - value:
                          label: DSP TEMP
                          unit: °C
                          precision: 1
                          dotColor: warning
                          bind:
                            - target: value
                              source: 'DBC/DspBoardTempMeasurement/DspBoardTemp'
                      - value:
                          label: DOCUMENTATION
                          value: Open
                          hyperlink: https://www.prohelion.com
                          openHyperLinkInNewWindow: true
```
