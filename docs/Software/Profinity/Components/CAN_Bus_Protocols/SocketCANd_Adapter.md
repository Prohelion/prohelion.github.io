---
title: SocketCANd Adapter
description: "Connect Profinity over TCP to a socketcand daemon on this or another machine, and set its bus name, IP address, port, and timeout."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# SocketCANd Adapter

The **SocketCANd Adapter** connects over TCP to the [socketcand](https://github.com/linux-can/socketcand) daemon, which can run on this machine or on another one.
The machine running socketcand sets the bit rate of the interface, not Profinity.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["CAN interface on the socketcand host"]
    end
    subgraph Profinity["Profinity"]
        Component["SocketCANd adapter component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>socketcand on the host machine passes the CAN interface to the SocketCANd Adapter component over TCP</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **SocketCANd Adapter** in the **Adapters** group, or select it under **Discovered** if Auto Discovery lists it.
2. Set **Bus name** to the interface that socketcand serves, and **IP address** to the machine that runs it.
3. Leave **Port** as 29536 unless socketcand listens on another port.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier**, **Socket CAN settings**, and **Network connection settings**.

<figure markdown>
![The SocketCANd Adapter settings dialog on its Settings tab, showing the Component identifier, Socket CAN settings, and Network connection settings groups](../../images/socketcand-adapter-settings.png)
<figcaption>SocketCANd Adapter settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `SocketCANd Adapter` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Bus name** | **Socket CAN settings** | Choice | `can0` | The SocketCAN interface on the machine running socketcand: `can0` to `can9`, or `vcan0` to `vcan9`. |
| **IP address** | **Network connection settings** | Text | `127.0.0.1` | The IP address of the machine running socketcand. |
| **Port** | **Network connection settings** | Whole number | 29536 | The port that socketcand listens on, from 1 to 65535. |
| **Timeout** | **Network connection settings** | Time | 2000 | The TCP timeout in milliseconds, from 0 to 60000. |
| **Auto connect** | **Network connection settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |


## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. Common causes are a wrong IP address or port, or a wrong SocketCAN interface name. |
| The adapter is not discovered, or does not connect. | A firewall blocks UDP port 42000 for discovery, or TCP port 29536 (or the configured **Port**) for the connection. | Allow those ports through the firewall. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
