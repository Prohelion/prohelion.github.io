---
title: Peak Systems CAN Adapter
description: "Connect a Peak CAN to USB adapter to Profinity through the Peak driver, and set its channel and bit rate."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# Peak Systems CAN Adapter

The **Peak Systems CAN Adapter** connects to a [Peak CAN to USB adapter](https://www.peak-system.com/PCAN-USB.199.0.html?&L=1) through the Peak driver.
Install the driver before starting Profinity, and use the Peak tools to confirm that the adapter works.
On Linux, a Peak adapter appears as a SocketCAN interface, so use the [SocketCAN Adapter](SocketCAN_Adapter.md) instead.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["Peak CAN to USB adapter"]
    end
    subgraph Profinity["Profinity"]
        Component["Peak adapter component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>The Peak adapter passes CAN messages through the Peak driver to the Peak Systems CAN Adapter component</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **Peak Systems CAN Adapter** in the **Adapters** group. Auto Discovery finds a Peak adapter on Windows only, so add it manually on other systems.
2. Check that **PCAN channel ID** matches the adapter, such as USB 01.
3. Set **PCAN BaudRate** to the bit rate of the bus.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier** and **Peak PCAN Settings**.

<figure markdown>
![The Peak Systems CAN Adapter settings dialog on its Settings tab, showing the Component identifier and Peak PCAN Settings groups](../../images/peak-can-adapter-settings.png)
<figcaption>Peak Systems CAN Adapter settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Peak Systems CAN Adapter` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **PCAN channel ID** | **Peak PCAN Settings** | Choice | USB 01 | The channel of the adapter: USB 01 to USB 16, LAN 01 to LAN 16, or PCI 01 to PCI 16, where PCI is Peripheral Component Interconnect. Auto Discovery fills it in. |
| **PCAN BaudRate** | **Peak PCAN Settings** | Choice | 500K baud | 5K, 10K, 20K, 33K, 47K, 50K, 83K, 95K, 100K, 125K, 250K, 500K, 800K, or 1M baud. |
| **Auto connect** | **Peak PCAN Settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |


## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. A missing Peak driver is a common cause. |
| The adapter does not appear in the **Discovered** category, or shows a red status with the message "The Peak driver is not installed. Install the latest Peak drivers from the Peak website, then restart Profinity." | The Peak driver is not installed. | Install the latest driver from the [Peak System website](https://www.peak-system.com/), confirm with the Peak tools that the adapter works, then restart Profinity. |
| The adapter is plugged in and still shows red. | The driver is out of date, which stops the adapter connecting. | Update the driver. Peak updates its driver often. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
