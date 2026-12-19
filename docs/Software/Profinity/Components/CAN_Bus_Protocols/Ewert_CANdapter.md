---
title: Ewert CANdapter
description: "Connect an Ewert Energy CANdapter to Profinity over its USB serial port, and set its COM port and bit rate."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# Ewert CANdapter

The **Ewert CANdapter** component connects to an Ewert Energy CANdapter over its USB serial port.
It works the same way on every platform.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["Ewert CANdapter on USB"]
    end
    subgraph Profinity["Profinity"]
        Component["CANdapter component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>The CANdapter passes CAN messages over its USB serial port to the Ewert CANdapter component</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **Ewert CANdapter** in the **Adapters** group. Add it manually, because Auto Discovery does not list a CANdapter.
2. Choose the **Candapter COM port** of the adapter.
3. Set **Candapter BaudRate** to the bit rate of the bus.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier** and **Ewert Candapter Settings**.

<figure markdown>
![The Ewert CANdapter settings dialog on its Settings tab, showing the Component identifier and Ewert Candapter Settings groups](../../images/ewert-candapter-settings.png)
<figcaption>Ewert CANdapter settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Ewert CANdapter` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Candapter COM port** | **Ewert Candapter Settings** | Choice | None | The USB serial port, such as `COM3` on Windows or `/dev/ttyUSB0` on Linux and macOS. Required. |
| **Candapter BaudRate** | **Ewert Candapter Settings** | Choice | 500K baud | 10K, 20K, 50K, 100K, 125K, 250K, 500K, 800K, or 1M baud. |
| **Auto connect** | **Ewert Candapter Settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |


## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. A common cause is the wrong **Candapter COM port**. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
