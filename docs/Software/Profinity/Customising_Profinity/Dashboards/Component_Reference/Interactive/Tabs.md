---
title: Tabs component
description: "Organise several data views into tabs whose headers carry a status lamp and caption, with panels as the body of each tab."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Tabs component
Tabs organise information into separate views that the user switches between.
The header of each tab carries a status lamp and a caption.

<figure markdown>
![A row of tabs labelled CMU 1 onwards, each with a status lamp in its header. The CMU 1 tab is open, showing total voltage, PCB temperature, and cell temperature readouts beside a bar chart of voltages.](../../images/tabs.png)
<figcaption>Tabs with header lamps</figcaption>
</figure>

Use tabs to organise data into views, to separate different types of information, and to build a multi-page interface within a single dashboard.
Use an [Accordion](../Layout/Accordion.md) when sections should expand and collapse in place on one page.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `class` | string | No | None | CSS class added to the `tabs` element |
| `items` | array | Yes | None | Array of objects that each contain a single `tab`, which together form the tab strip |

Profinity accepts `id` but ignores it.

A tabs component with one tab displays the tab as the active tab and hides the switching control.

### Tab parameters

Each item in `items` must contain a `tab` object with:

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `enabled` | boolean | No | `true` | When `false`, the tab header uses the disabled style. Bind it with the `enabled` target |
| `visible` | boolean | No | `true` | When `false`, Profinity hides the tab header. Bind it with the `visible` target. Profinity also hides a tab whose bound data is unavailable |
| `bind` | array | No | None | [Data binding](../../Data_Binding/index.md) for the tab. The tab handles the `enabled` and `visible` targets |
| `header` | array | Yes | None | Content of the tab label in the tab strip. Each item must be an object that contains a `lamp`, which forms the status lamp and caption of the tab. Refer to [Lamp component](../Data/Lamp.md) |
| `items` | array | Yes | None | Content shown when the tab is active. Each item must be an object that contains a [`panels`](../Layout/Panels.md) grid |

Profinity accepts `id` and `class` but ignores them.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

``` yaml
dashboard:
  items:
    - row:
        items:
          - tabs:
              items:
                - tab:
                    enabled: true
                    visible: true
                    header:
                      - lamp:
                          color: disabled
                          value: 1
                          label: INFO
                    items:
                      - panels:
                          items:
                            - panel:
                                title: Low Voltage
                                items:
                                  - readouts:
                                      items:
                                        - readout:
                                            label: 15v RAIL
                                            precision: 1
                                            bind:
                                              - target: value
                                                source: 'DBC/VoltageRail15VMeasurement/Supply15V'
                                        - readout:
                                            label: 1.9v RAIL
                                            precision: 1
                                            bind:
                                              - target: value
                                                source: 'DBC/VoltageRail3V31V9Measurement/Supply1V9'
                - tab:
                    header:
                      - lamp:
                          color: disabled
                          value: 1
                          label: TEMPERATURES
                    items:
                      - panels:
                          items:
                            - panel:
                                title: Board Temperature
                                items:
                                  - readouts:
                                      items:
                                        - readout:
                                            label: DSP TEMP
                                            unit: °C
                                            precision: 1
                                            bind:
                                              - target: value
                                                source: 'DBC/DspBoardTempMeasurement/DspBoardTemp'
```

Each `tab` in `items` adds one header to the tab strip, so the example displays the tabs **INFO** and **TEMPERATURES**.
