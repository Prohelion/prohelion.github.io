---
title: Tritium Can to Ethernet Bridge
description: "Add a Prohelion or Tritium CAN to Ethernet bridge to a profile over UDP or TCP, and set its protocol version, bus number, and packet forwarding."
type: component
owner: Documentation
last_reviewed: 2026-12-18
---

# Tritium Can to Ethernet Bridge

The **Tritium Can to Ethernet Bridge** component connects Profinity to a [Prohelion or Tritium CAN to Ethernet bridge](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/index.md).
The bridge holds the CAN bit rate (default 500 kbit/s), so this adapter has no bit rate setting.
You set the bit rate, static IP address, and bus number of the bridge itself in the bridge firmware, as described in [CAN Bridge Configuration](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Bridge_Configuration.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["CAN to Ethernet bridge"]
    end
    subgraph Profinity["Profinity"]
        Component["Tritium bridge component"] --> Devices["Device components"]
    end
    Source --> Component
```
<figcaption>The bridge sends CAN messages over UDP or TCP to the Tritium Can to Ethernet Bridge component, which makes them available to the device components in the profile</figcaption>
</figure>

## Quick start

You need the **Modify components** permission.

1. Select **ADD COMPONENT**, then select **Tritium Can to Ethernet Bridge** in the **Adapters** group, or select the bridge under **Discovered** if Auto Discovery lists it.
2. Leave **Network protocol** as `UDP`, or choose `TCP` and enter the bridge's **IP address**.
3. Set **Tritium protocol version** to match the bridge firmware, and **Bus number** to the Virtual Bus Number set in the bridge.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Check that the status indicator beside the adapter in the sidebar turns green once CAN traffic arrives.

## Settings

Its settings dialog groups the settings under **Component identifier**, **Bridge settings**, **Connection settings**, **TCP CAN packet forwarding**, **Selective filtering**, and **Device settings**, and shows only the fields that apply to the chosen **Network protocol**.
The following capture has `TCP` chosen, so it shows the forwarding fields and hides **Allow loopback traffic**.

<figure markdown>
![The Tritium Can to Ethernet Bridge settings dialog on its Settings tab with TCP chosen as the network protocol, showing the Component identifier, Bridge settings, Connection settings, TCP CAN packet forwarding, and Device settings groups](../../images/tritium-can-to-ethernet-bridge-settings.png)
<figcaption>Tritium Can to Ethernet Bridge settings with TCP chosen</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Tritium Can to Ethernet Bridge` | The name of the adapter, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Network protocol** | **Bridge settings** | Choice | `UDP` | `UDP` or `TCP`. |
| **Tritium protocol version** | **Bridge settings** | Choice | `V1` | `V1` or `V2`. Must match the firmware of the bridge. Auto Discovery sets it to match. |
| **IP address** | **Bridge settings** | Text | `127.0.0.1` | The IP address of the bridge. TCP only. |
| **Bus number** | **Bridge settings** | Whole number | 13 | The bus number of the bridge, from 0 to 13 for `V1` and 0 to 32767 for `V2`. It must match the Virtual Bus Number set in the bridge firmware, because Profinity drops packets from other bus numbers. |
| **UDP TTL** | **Bridge settings** | Whole number | 128 | The time to live of the UDP packets that Profinity transmits, from 1 to 1024. |
| **Auto connect** | **Connection settings** | On or off | On | Connects when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Forward address** | **TCP CAN packet forwarding** | Hexadecimal number | `0x0` | The lowest CAN identifier that the bridge forwards. TCP only. |
| **Forward address range** | **TCP CAN packet forwarding** | Hexadecimal number | `0xFFFFFFFF`, all CAN identifiers | The size of the identifier range that the bridge forwards. TCP only. |
| **Allow loopback traffic** | **Selective filtering** | On or off | Off | Shows the packets that the bridge receives back from its own transmissions. UDP only. |
| **Milliseconds valid** | **Device settings** | Whole number | 5000 | How long the CAN traffic from the bridge counts as valid before Profinity assumes the connection is lost, from -1 to 60000 milliseconds. |

UDP uses the multicast group 239.255.60.60 on port 4876, so several clients can share one bridge.
TCP connects to the IP address of the bridge on port 4876, and a physical bridge accepts only one TCP connection.
[CAN-TCP Bridging](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Ethernet_Interface/CAN_TCP_Bridging.md) describes the forwarding range.

A profile can hold only one Tritium or Virtual adapter for each bus number.
Two bridges that share a bus number on one Ethernet network join their CAN buses into one virtual bus, so give every bridge a unique bus number unless you are joining two buses deliberately.
Refer to [Network Topologies](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Network_Topologies.md).

Profinity discovers a bridge from the UDP heartbeat datagrams that it sends periodically, as described in [Bridge Heartbeat](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Ethernet_Interface/Bridge_Heartbeat.md).
The bridge documentation covers further troubleshooting in the [Quickstart](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Quickstart.md), [Supported Network Setups](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Supported_Network_Setups.md), and [Common Problems and Solutions](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Common_Problems_And_Solutions.md).

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| An amber indicator | The adapter is connected, but no data is arriving. | Check that the bit rate matches the bus, that the bus is terminated, and whether another device is transmitting. |
| A red indicator | An attempt to connect failed, or the connection dropped. | Read the [Logs](../../Administration/Logs_Config.md) page under **ADMIN** for the reason. Common causes are a wrong TCP bridge address or port. |
| The bridge does not appear in the **Discovered** category. | The bridge and the PC are on different subnets, and Auto Discovery works only within one subnet. | Add the bridge manually with its IP address and the TCP protocol. |
| The bridge does not appear in the **Discovered** category. | A firewall blocks UDP and TCP port 4876 for the bridge. | Allow UDP and TCP port 4876 for the bridge. |
| The bridge does not appear in the **Discovered** category. | A WiFi router blocks broadcast UDP. | Check that the WiFi router passes broadcast UDP. |

For the status colours, and the bit rate that every device on a CAN bus must share, refer to [CAN bus adapters](index.md#adapter-status).
