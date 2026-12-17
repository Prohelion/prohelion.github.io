---
title: Tables component
description: "Data table display with heatmap visualisation, highlighting, and value threshold alerts for multi-dimensional data."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Tables component

A table presents structured data in rows and columns.
Heatmaps, highlighting, and threshold alerts help analyse the data.

<figure markdown>
![A table of values in rows and columns with cells coloured as a heatmap](../../images/tables.png)
<figcaption>Tables component displaying structured data in rows and columns with heatmap visualisation</figcaption>
</figure>

Use a table for structured and multi-dimensional data, large sets of values, and comparisons between values.
Use [Readouts](Readouts.md) for a few individual values, and a [Chart](Charts.md) when the shape of the data matters more than the exact values.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `tableHeaders` | array | Yes, the key must be present | None | Column definitions for tables whose data is an array of row objects. For time series data the headers are not used, so set it to `[]` |
| `value` | array | No | None | Not used for display. Leave it out, and the table shows `Loading table data...` until the first data arrives. Set it to `[]` to skip that message. The rows come from `bind` at run time |
| `selectColumns` | boolean | No | `false` | Lets the user show and hide individual columns |
| `minValueToDisplay` | number | No | None | Leaves numeric cells below this value empty |
| `maxValueToDisplay` | number | No | None | Leaves numeric cells above this value empty |
| `heatmap` | boolean | No | `false` | Colours cells on a scale from pale yellow to green between the lowest and highest values in the table |
| `highlightMin` | boolean | No | `false` | Highlights the lowest value or values in the table |
| `highlightMax` | boolean | No | `false` | Highlights the highest value or values in the table |
| `highlightAtOrBelow` | number | No | None | Highlights cells at or below this value |
| `highlightAtOrAbove` | number | No | None | Highlights cells at or above this value |
| `highlightIfEqualTo` | number | No | None | Highlights cells that equal this value exactly. An exact match takes priority over the range settings |
| `alertAtOrBelow` | number | No | None | Colours cells at or below this value as an alert |
| `alertAtOrAbove` | number | No | None | Colours cells at or above this value as an alert |
| `alertIfEqualTo` | number | No | None | Colours cells that equal this value as an alert. An exact match takes priority over the range settings |
| `displayPositive` | boolean | No | `false` | Shows the absolute value of negative numbers |
| `conversionFactor` | number | No | None | Factor that multiplies each displayed number, for example for a unit conversion |
| `precision` | number | No | None | Number of decimal places for numeric cells |
| `rowNames` | array of string | No | None | Custom name for each row when the bound data is a time series. A row without a name uses the label of its series |
| `columnNames` | array of string | No | None | Custom heading for each value column when the bound data is a time series. The table numbers a column without a name, counting from `1` |
| `bind` | array | No | None | [Data binding](../../Data_Binding/index.md) that supplies the table data from tags, either as an array of row objects or as a series. Use the `value` target |

Profinity accepts `id`, `class`, `label`, `enabled`, and `visible` but ignores them.

The web interface applies the settings to each numeric cell in this order:

1. The web interface tests the display range (`minValueToDisplay` and `maxValueToDisplay`) against the original value, and leaves a cell outside the range empty.
2. The web interface applies `conversionFactor`, `displayPositive`, and `precision` to the displayed text.

The highlight, alert, and heatmap colours follow the original value.

### Table header parameters

Each item in `tableHeaders` must contain a `header` object with:

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `accessorKey` | string | Yes | None | Field path in each row object that supplies the cells of the column |
| `value` | string | Yes | None | Text of the column header |

## Example

Enter the examples in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

The example follows the cell voltage table of the Prohelion Battery Management Unit (BMU) dashboard.
It assumes a Prohelion BMU component is in the profile, added as described on the [Prohelion BMU](../../../../Components/Battery_Management_Systems/Prohelion_BMU/index.md) page.
Each cell value is in millivolts, and the value `-32768` marks a cell position that is not present.
The setting `minValueToDisplay: 0` leaves those cells empty.

``` yaml
dashboard:
  items:
    - row:
        items:
          - table:
              tableHeaders:
                - header:
                    accessorKey: name
                    value: Node Number
                - header:
                    accessorKey: cell1mV
                    value: Cell 1 mV
                - header:
                    accessorKey: cell2mV
                    value: Cell 2 mV
              minValueToDisplay: 0
              heatmap: true
              highlightMin: true
              highlightMax: true
              displayPositive: true
              bind:
                - target: value
                  source: /Prohelion BMU/Properties/PackData/Nodes/Values
```

The same table can flag low cells instead of only the lowest and highest.
In this example:

- `highlightAtOrBelow` highlights cells at or below 2500 mV.
- `alertAtOrBelow` colours cells at or below 2000 mV as an alert.
- `precision: 0` shows whole millivolts.

``` yaml
dashboard:
  items:
    - row:
        items:
          - table:
              tableHeaders:
                - header:
                    accessorKey: name
                    value: Node Number
                - header:
                    accessorKey: cell1mV
                    value: Cell 1 mV
                - header:
                    accessorKey: cell2mV
                    value: Cell 2 mV
              minValueToDisplay: 0
              heatmap: true
              highlightAtOrBelow: 2500
              alertAtOrBelow: 2000
              precision: 0
              bind:
                - target: value
                  source: /Prohelion BMU/Properties/PackData/Nodes/Values
```
