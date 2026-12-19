---
title: Peak Systems CANFD Adapter
description: "Connect a Peak adapter that supports CAN with Flexible Data-rate to Profinity, and set its channel, classic bit rate, and CAN FD bit rate."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# Peak Systems CANFD Adapter

The **Peak Systems CANFD Adapter** connects to a Peak adapter that supports CAN with Flexible Data-rate (CAN FD).
It needs the same Peak driver as the [Peak Systems CAN Adapter](Peak_CAN_Adapter.md), installed before Profinity starts.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["Peak CAN FD adapter"]
    end
    subgraph Profinity["Profinity"]
        Component["Peak FD adapter component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>The Peak adapter passes CAN and CAN FD messages through the Peak driver to the Peak Systems CANFD Adapter component</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **Peak Systems CANFD Adapter** in the **Adapters** group. Auto Discovery finds a Peak adapter on Windows only, so add it manually on other systems.
2. Check that **PCAN channel ID** matches the adapter, such as USB 01.
3. Turn on **Connect with CAN FD** to run in CAN FD mode, and set **PCAN BaudRate FD**. Otherwise set **PCAN BaudRate** to the bit rate of the bus.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier**, **Peak PCAN Settings**, and **Peak PCAN FD settings**.

<figure markdown>
![The Peak Systems CANFD Adapter settings dialog on its Settings tab, showing the Component identifier, Peak PCAN Settings, and Peak PCAN FD settings groups](../../images/peak-can-fd-adapter-settings.png)
<figcaption>Peak Systems CANFD Adapter settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Peak Systems CANFD Adapter` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **PCAN channel ID** | **Peak PCAN Settings** | Choice | USB 01 | The channel of the adapter: USB 01 to USB 16, LAN 01 to LAN 16, or PCI 01 to PCI 16. Auto Discovery fills it in. |
| **PCAN BaudRate** | **Peak PCAN Settings** | Choice | 500K baud | The classic CAN bit rate, used when **Connect with CAN FD** is off. The values are the same as on the [Peak Systems CAN Adapter](Peak_CAN_Adapter.md). |
| **Auto connect** | **Peak PCAN Settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Connect with CAN FD** | **Peak PCAN FD settings** | On or off | Off | Runs the adapter in CAN FD mode. |
| **PCAN BaudRate FD** | **Peak PCAN FD settings** | Choice | J2284_4 | The CAN FD bit rate, used when **Connect with CAN FD** is on: J2284_4 (500 kbit/s, data 2 Mbit/s) or J2284_5 (500 kbit/s, data 5 Mbit/s). |


## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. A missing Peak driver is a common cause. |
| The adapter does not appear in the **Discovered** category, or shows a red status with the message "The Peak driver is not installed. Install the latest Peak drivers from the Peak website, then restart Profinity." | The Peak driver is not installed. | Install the latest driver from the [Peak System website](https://www.peak-system.com/), confirm with the Peak tools that the adapter works, then restart Profinity. |
| The adapter is plugged in and still shows red. | The driver is out of date, which stops the adapter connecting. | Update the driver. Peak updates its driver often. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
