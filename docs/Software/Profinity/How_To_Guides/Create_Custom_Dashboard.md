---
title: How to create a custom dashboard
description: "Build a dashboard for a Dashboard Component or a Custom Component in the Visual Editor, bind tags to show live data, and use the YAML tab as an alternative."
type: task
owner: Documentation
last_reviewed: 2026-10-20
---

# How to create a custom dashboard

Create your first custom dashboard in the dashboard visual editor.
You can build it without writing YAML.

A custom dashboard can belong to either of two component types:

- A [Dashboard Component](../Components/Dashboard/Dashboard_Component.md) has no DBC file, so it shows tags that other components already publish.
  Examples are a battery management system (BMS), a motor controller, or an industrial protocol client.
- A [Custom Component](../Components/Custom_Components/Using_a_Custom_Component.md) has its own DBC file, so it shows the signals that the DBC file decodes from the CAN bus.

Both start from the same template dashboard and use the same editor, so the steps on this page apply to either type, and only the tag paths differ.

## Prerequisites

- One of the following components in your profile:
    - A Dashboard Component (refer to [Add a Dashboard Component](../Components/Dashboard/Dashboard_Component.md#add-a-dashboard-component)), plus at least one other component that publishes the tags to show
    - A Custom Component (refer to [Using a Custom Component](../Components/Custom_Components/Using_a_Custom_Component.md#add-a-custom-component)) with a CAN database (DBC) file attached.
      A signal has a tag to bind only when a DBC file is attached.
- The **Modify dashboards** permission, which lets you edit dashboards

To practise with only a recorded log, load the Example Profile and replay `example_log.csv`, as described in the [Quick start guide](../Getting_Started/Quick_Start.md).
Add a Dashboard Component and bind to a tag such as `/Prohelion BMU/DBC/PackStateOfCharge/SOCPercent`, where `Prohelion BMU` is the name of the BMU component in the Example Profile.

## Open the dashboard editor

1. Select your **Dashboard Component** or **Custom Component** in the sidebar.
2. Select the pencil (**Edit Dashboard**) icon in the menu at the right of the dashboard title bar.
   The editor opens in **DESIGN** mode, which is the visual editor, with a "CUSTOM DASHBOARD" starter dashboard.

## Add your first data binding

1. In the dashboard tree, select the **value** element labelled **CUSTOM DASHBOARD**.
2. In the **Inspector**, change the label to `TEMPERATURE`.
3. In the **Binding** section, add a binding for the `value` property. In **Source**, type the tag path in the **Tag path** box, or select **Browse tags** to choose the tag.

In a Custom Component, a source that starts with `DBC/` is relative to the component that owns the dashboard, such as `DBC/Temperature/Value`.
In a Dashboard Component, which has no DBC file, start the source with `/` and the name of the component that publishes the tag, such as `/My Device/DBC/Temperature/Value`.
[Data binding](../Customising_Profinity/Dashboards/Data_Binding/index.md#binding-source-paths) describes the source paths in full.

## Add more components

1. In the dashboard tree, select the **Pill group** that holds the value.
2. Select **ADD** above the dashboard tree, and choose **Value** in the **Add component** window.
3. Set its label to `PRESSURE` in the **Inspector** and bind it to the pressure tag in the **Binding** section.

The **Add component** window lists only the components that fit inside the element selected in the dashboard tree.

<figure markdown>
![The Add component window over the dashboard editor with a row selected, showing a button for each component that fits in a row, such as Group, Pill, Readouts, Chart, and Lamp, and a CLOSE button](../images/dashboard-add-component-window.png)
<figcaption>The Add component window with a row selected in the dashboard tree</figcaption>
</figure>

To see or edit the YAML for what you built, select the **YAML** tab, as [Visual Editor reference](../Customising_Profinity/Dashboards/Visual_Editor.md#yaml-tab) describes.

## Validate and save

1. Fix anything that the red banner above the dashboard tree reports, because the editor refuses **SAVE** while a schema error remains.
2. Select **SAVE** when the banner has gone.
3. Select the close icon (x) at the top right of the editor to see the result on the dashboard, because **DESIGN** is an outline and not a live preview.

The dashboard now shows your two labelled values with live data.

## Next steps

- [Build a dashboard in the Visual Editor](../Customising_Profinity/Dashboards/Build_a_Dashboard.md): the editor in full
- [Profinity dashboard development guide](../Customising_Profinity/Dashboards/index.md): the full reference for dashboards
- [Core elements](../Customising_Profinity/Dashboards/Core_Elements.md): more complex layouts
- [Component reference](../Customising_Profinity/Dashboards/Component_Reference/index.md): available components
- [Motor controller dashboard example](../Customising_Profinity/Dashboards/Motor_Controller_Dashboard_Example.md): a complete dashboard, section by section
