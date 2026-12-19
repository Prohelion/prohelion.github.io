---
title: SocketCAN Adapter
description: "Connect Profinity to a SocketCAN interface on a Docker or Linux host, and set its bus name."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# SocketCAN Adapter

SocketCAN is the CAN interface of the Linux kernel.
The **SocketCAN Adapter** connects to a SocketCAN interface on the machine running Profinity, and is available on [Docker](../../Installation/Docker/index.md) and Linux installations only, including a [Linux archive install](../../Installation/Linux_and_macOS_Archive_Installation.md).
A Peak adapter plugged into a Linux host also appears there as a SocketCAN interface.
The operating system sets the bit rate of the interface, not Profinity.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["CAN interface on the host"]
    end
    subgraph Profinity["Profinity"]
        Component["SocketCAN adapter component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>The Linux kernel passes the CAN interface to the SocketCAN Adapter component</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **SocketCAN Adapter** in the **Adapters** group.
2. Set **Bus name** to the interface, such as `can0`.
3. Select **ADD COMPONENT** at the bottom of the dialog.
4. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier** and **Socket CAN settings**.

<figure markdown>
![The SocketCAN Adapter settings dialog on its Settings tab, showing the Component identifier and Socket CAN settings groups](../../images/socketcan-adapter-settings.png)
<figcaption>SocketCAN Adapter settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `SocketCAN Adapter` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Bus name** | **Socket CAN settings** | Choice | `can0` | The SocketCAN interface, such as `can0`. |
| **Auto connect** | **Socket CAN settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |


## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. A common cause is a wrong SocketCAN interface name. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
