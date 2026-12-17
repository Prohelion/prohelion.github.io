---
title: Component reference
description: "Reference for the dashboard components in four categories: layout, data display, content, and interactive."
type: index
owner: Documentation
last_reviewed: 2026-10-14
---

# Component reference

This reference describes the dashboard components available in Profinity.
The components fall into four categories:

- Layout components structure a dashboard.
- Data components display and visualise data from the Controller Area Network (CAN) bus and from system properties.
- Content components show fixed content or direct the user elsewhere.
- Interactive components provide interaction and control.

A fifth group, image and model components, is listed at the end of the component table.

## How to use this reference

In the [Visual Editor](../Build_a_Dashboard.md), you add these components with **Add** and set their parameters in the **Inspector**.
The YAML examples on each page show the same component as it appears in the editor's **YAML** tab.

Each component page opens with a sentence that defines the component.
The page then says when to choose the component and when to choose another, lists its parameters, and gives an example.
Where a page has further guidance, it adds a section after the example.

The [Image](Images_and_Models/Image.md) and [3D model](Images_and_Models/Model.md) pages cover what differs between the two.
The overlay tables that they share are on [Overlay elements](Images_and_Models/Overlay_Elements.md).

The Parameters tables list every parameter that Profinity accepts on a component.
Each entry gives the type, whether the parameter is required, the default value and a description that includes the allowed values.
A parameter that is accepted but has no effect is named in a sentence under the table, and can be omitted.
A dashboard that contains a parameter the page does not list at all is rejected when it is saved.

The `bind` parameter takes an array of binding objects on every component that lists it.
The [Data binding](../Data_Binding/index.md) page describes the binding properties and the targets that each component handles.

## Component categories

| Category | Component | Description |
|----------|-----------|-------------|
| Layout | [Row](Layout/Row.md) | Basic layout container |
| Layout | [Group](Layout/Group.md) | Container for related components |
| Layout | [Panels](Layout/Panels.md) | Grid of panels |
| Layout | [Panel](Layout/Panel.md) | Titled panel within a grid |
| Layout | [Pill](Layout/Pill.md) | Status pill with grouped readouts and an icon |
| Layout | [Accordion](Layout/Accordion.md) | Collapsible content sections |
| Layout | [Titlebar](Layout/Titlebar.md) | Dashboard header with a status lamp and menu toolbar |
| Layout | [Footer](Layout/Footer.md) | Dashboard footer bar |
| Data | [Lamps](Data/Lamps.md) | Grid of status indicators |
| Data | [Lamp](Data/Lamp.md) | Single status indicator |
| Data | [Readouts](Data/Readouts.md) | Numerical and text displays |
| Data | [Charts](Data/Charts.md) | Data visualisation |
| Data | [State](Data/State.md) | State machine diagram |
| Data | [Tables](Data/Tables.md) | Tabular data display |
| Data | [Caption](Data/Caption.md) | Bound text caption |
| Data | [Message](Data/Message.md) | One-line message with an icon, title and text, coloured by level |
| Content | [Icon](Content/Icon.md) | Single icon |
| Content | [HTML](Content/HTML.md) | Custom HTML content or a map that follows a position |
| Content | [Redirect](Content/Redirect.md) | Immediate navigation to another location |
| Interactive | [Tabs](Interactive/Tabs.md) | Tabbed views |
| Interactive | [Actions](Interactive/Actions.md) | Buttons and icons that run actions |
| Interactive | [Toggles](Interactive/Toggles.md) | On/off switches |
| Image and model | [Image](Images_and_Models/Image.md) | Image with regions, icons, buttons, and data values |
| Image and model | [3D model](Images_and_Models/Model.md) | 3D model with regions, icons, buttons, and data values |
| Image and model | [Overlay elements](Images_and_Models/Overlay_Elements.md) | Element parameters, action invocation, layers, icon sources, display types and annotation lines shared by both |

## Nesting rules

Some components accept only particular components in their `items`.
A [Panels](Layout/Panels.md) component holds `panel` entries, and a [Panel](Layout/Panel.md) holds a chart, lamps, state, group, readouts, table, HTML, redirect, caption, or message component, so any other component goes inside a `group`.
A [Tab](Interactive/Tabs.md) holds `panels` entries in its `items`, and an [Accordion](Layout/Accordion.md) holds `row` entries.

## Next steps

- [Data binding](../Data_Binding/index.md): connect components to data.
- [Core elements](../Core_Elements.md): the structure of a dashboard.
- [Conditional styling](../Data_Binding/Conditional_Styling.md): dynamic visual effects.
- [Motor controller dashboard example](../Motor_Controller_Dashboard_Example.md): a complete dashboard.
