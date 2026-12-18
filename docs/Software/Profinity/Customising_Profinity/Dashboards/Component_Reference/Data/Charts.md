---
title: Charts component
description: "Data visualisation component supporting line, bar, radar, pie, doughnut, bubble, scatter, and polar area charts."
type: reference
owner: Documentation
last_reviewed: 2026-11-04
---

# Charts component

A chart is a graphical representation of bound or static data that shows patterns and changes over time.
Profinity supports eight [chart types](#chart-types), and the figures show a line chart and a bar chart.

<figure markdown>
![A line chart of one series over about fourteen minutes, flat near zero, spiking to about 3,000 at 16:09, then varying between 500 and 2,000.](../../images/charts_line.png)
<figcaption>Line chart component displaying data trends over time with connected data points</figcaption>
</figure>

<figure markdown>
![A bar chart with rectangular bars that compare values across categories](../../images/charts_bar.png)
<figcaption>Bar chart component displaying data comparison using rectangular bars</figcaption>
</figure>

Use a chart for data trends, historical analysis, performance monitoring and time series data.
Use [Readouts](Readouts.md) when only the latest value matters, and a [Table](Tables.md) when the exact values matter more than the shape of the data.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `id` | string | No | None | Optional identifier of the chart. The value is not displayed |
| `type` | string | Yes | None | Chart type, one of `bar`, `line`, `radar`, `doughnut`, `pie`, `polarArea`, `bubble`, or `scatter`. Refer to [Chart types](#chart-types) for details |
| `value` | object or array | No | None | Static chart data, or a starting shape for a chart whose live series come from `bind` |
| `start` | string | Line charts and charts with a time series | `-10m` | Start of the one time window that every series on the chart shares, relative to now, such as `-10m`, or an ISO 8601 instant. Pie, doughnut, radar, and polar area charts do not accept it |
| `stop` | string | No | `0m` | End of the shared time window, where `0m` is now |
| `legend` | boolean | No | Depends on chart type | Whether to show the legend. The default is `true` for `line`, `pie`, `doughnut`, and `polarArea` charts, and `false` for `bar`, `radar`, `bubble`, and `scatter` charts. A `line` chart with more than one series always shows its legend, and `legend: false` does not hide it. On the other chart types, set `legend` to `false` to hide it |
| `refreshInterval` | number | No | None | Automatic refresh interval in milliseconds. The web interface honours values of `1000` and above. The chart ignores a smaller value and uses its live data bindings instead |
| `min` | number | No | None | Fixed lower bound of the value axis. When omitted, the chart calculates the bound from the data |
| `max` | number | No | None | Fixed upper bound of the value axis. When omitted, the chart calculates the bound from the data |
| `label` | string | No | None | Title displayed above the chart |
| `bind` | array | No | None | Tag and time-series bindings that supply the chart data. Use the `value` target |

Profinity accepts `class`, `showControls`, `enabled`, and `visible` but ignores them.

Most chart types take static data as `labels` and `datasets`, and a `bubble`, `scatter`, or `radar` chart takes datasets only.
A chart with a `refreshInterval` of `1000` or more polls for its data instead of using the live data feed.

### Chart binding options

A chart binding accepts two chart-only properties, as well as the common binding properties that the [Binding settings reference](../../Data_Binding/Binding_Settings_Reference.md) describes:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `seriesType` | string | Chart type | Overrides the chart `type` for one series with `line`, `bar`, or `scatter` |
| `stackScale` | boolean | `false` | When `true`, the series gets its own value axis in a stack of axes |

The same reference describes `seriesMode`, `start`, `stop`, `aggregationWindow`, and `aggregationFunction`.
A `seriesMode` of `timeSeriesDelta` plots the differences between successive samples.
Set `start` and `stop` on the chart, not on a binding, so that every series shares one window.
The [Visual Editor](../../Visual_Editor.md) sets `-10m` and `0m` on the chart when you choose a series mode and the chart has no window yet. The editor keeps a window that you have already set, and clearing the series mode clears the window.
Older values that a window reaches back to come from the [designated historian](../../../../Components/Historians/index.md#designated-historian), as described in [Live and past data](../../Data_Binding/index.md#live-and-past-data).

## Chart types

| Chart type | Use |
|------------|-----|
| `line` | Data points connected by lines, which suits trends over time |
| `bar` | Rectangular bars, which suit comparing discrete values or categories |
| `radar` | Multivariate data in a two-dimensional form |
| `doughnut` | A circular chart with a hole in the centre |
| `pie` | Proportional slices of a circle |
| `polarArea` | Sectors of a circle |
| `bubble` | Three dimensions of data: x, y, and size |
| `scatter` | Data points across two axes |

## Example

Enter the examples in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md). Each example starts with a `dashboard:` key, so pasting one replaces the whole dashboard.

A bar chart that takes its data from a binding:

``` yaml
dashboard:
  items:
    - row:
        items:
          - chart:
              type: bar
              legend: false
              bind:
                - target: value
                  source: /Prohelion BMU/Properties/PackData/CellTempsSummaryGraph
```

A line chart with static data:

``` yaml
dashboard:
  items:
    - row:
        items:
          - chart:
              type: line
              start: "-10m"
              legend: true
              value:
                labels: ["Jan", "Feb", "Mar", "Apr"]
                datasets:
                  - label: "Sales"
                    data: [65, 59, 80, 81]
                  - label: "Revenue"
                    data: [28, 48, 40, 19]
```

A line chart that shows the last five minutes of a time series:

``` yaml
dashboard:
  items:
    - row:
        items:
          - chart:
              type: line
              start: "-5m"
              stop: "0m"
              label: Bus Current
              legend: false
              bind:
                - target: value
                  source: "DBC/BusMeasurement/BusCurrent"
                  seriesMode: timeSeries
```

The same time series chart with a refresh interval of 5000 milliseconds:

``` yaml
dashboard:
  items:
    - row:
        items:
          - chart:
              type: line
              start: "-5m"
              stop: "0m"
              label: Bus Current
              legend: false
              refreshInterval: 5000
              bind:
                - target: value
                  source: "DBC/BusMeasurement/BusCurrent"
                  seriesMode: timeSeries
```
