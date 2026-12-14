---
title: CAN bus adapter settings
description: "Look up the parameters and defaults for each CAN bus adapter: Tritium CAN to Ethernet bridge, SocketCANd, Peak, CANdapter, and native SocketCAN."
type: reference
owner: Documentation
last_reviewed: 2026-10-20
---

# CAN bus adapter settings

These are the parameters that Profinity asks for when a [CAN bus adapter](index.md) is added manually.

## Adapter manual configuration

An adapter is added to a Profile in the same way as any other component, as described in [Add a component to a profile](../../../How_To_Guides/Add_Component_to_Profile.md).
When you add the adapter manually, Profinity prompts for the parameters on this page. Auto Discovery sets them from the discovered adapter.
The **Change Settings** button on the adapter dashboard changes them later.

Every adapter has the parameters in the following table.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Name** | Text | The name of the component. Must be unique. | The adapter's model name, such as `SocketCANd Adapter` or `Ewert CANdapter` |
| **Auto connect** | On or off | Connects to the adapter when the profile loads. Refer to [Connections and reconnecting](../../Connections_and_Reconnecting.md). | On |

**Name** sits in the **Component identifier** group with **Tag tree path**, which [Nest a component in the tag tree](../../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md) explains.
The remaining parameters depend on the type of adapter.

### Tritium CAN to Ethernet bridge

The **Tritium Can to Ethernet Bridge** adapter connects to a Prohelion or Tritium CAN to Ethernet bridge.
Its settings dialog groups the parameters under **Bridge settings**, **Connection settings**, **TCP CAN packet forwarding**, **Selective filtering**, and **Device settings**, and shows only the fields that apply to the chosen **Network protocol**.
The following capture has `TCP` chosen, so it shows the forwarding fields and hides **Allow loopback traffic**.

<figure markdown>
![The Tritium Can to Ethernet Bridge settings dialog on its Settings tab with TCP chosen as the network protocol, showing the Component identifier, Bridge settings, Connection settings, TCP CAN packet forwarding, and Device settings groups](../../../images/tritium-can-to-ethernet-bridge-settings.png)
<figcaption>Tritium Can to Ethernet Bridge settings with TCP chosen</figcaption>
</figure>

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Network protocol** | Choice | `UDP` or `TCP`. | `UDP` |
| **Tritium protocol version** | Choice | `V1` or `V2`. Must match the firmware of the bridge. | `V1` |
| **IP address** | Text | The IP address of the bridge. TCP only. | `127.0.0.1` |
| **Bus number** | Whole number | The bus number of the bridge, from 0 to 13 for `V1` and 0 to 32767 for `V2`. It must match the Virtual Bus Number set in the bridge firmware, because Profinity drops packets from other bus numbers. | 13 |
| **UDP TTL** | Whole number | The time to live of the UDP packets that Profinity transmits, from 1 to 1024. | 128 |
| **Auto connect** | On or off | Connects to the bridge when the profile loads. | On |
| **Forward address** | Hexadecimal number | The lowest CAN identifier that the bridge forwards. TCP only. | `0x0` |
| **Forward address range** | Hexadecimal number | The size of the identifier range that the bridge forwards. TCP only. | `0xFFFFFFFF`, all CAN identifiers |
| **Allow loopback traffic** | On or off | Shows the packets that the bridge receives back from its own transmissions. UDP only. | Off |
| **Milliseconds valid** | Whole number | How long the CAN traffic from the bridge counts as valid before Profinity assumes the connection is lost, from -1 to 60000 milliseconds. | 5000 |

UDP uses the multicast group 239.255.60.60 on port 4876, so several clients can share one bridge.
TCP connects to the IP address of the bridge on port 4876, and a physical bridge accepts only one TCP connection.
The forwarding range is described in [CAN-TCP Bridging](../../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Ethernet_Interface/CAN_TCP_Bridging.md).

Auto Discovery sets the **Tritium protocol version** to match the bridge firmware.
A profile can hold only one Tritium or Virtual adapter for each bus number.
Two bridges that share a bus number on one Ethernet network join their CAN buses into one virtual bus.

Give every bridge a unique bus number unless you are joining two buses deliberately.
Refer to [Network Topologies](../../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Network_Topologies.md).

The bridge holds the CAN bit rate (default 500 kbit/s), so this adapter has no bit rate parameter.
The bit rate, static IP address, and bus number of the bridge itself are set in the bridge firmware, as described in [CAN Bridge Configuration](../../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Bridge_Configuration.md).

### SocketCANd

The **SocketCANd Adapter** connects over TCP to the socketcand daemon, which can run on this machine or on another one.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Bus name** | Choice | The SocketCAN interface on the machine running socketcand: `can0` to `can9`, or `vcan0` to `vcan9`. | `can0` |
| **IP address** | Text | The IP address of the machine running socketcand. | `127.0.0.1` |
| **Port** | Whole number | The port that socketcand listens on, from 1 to 65535. | 29536 |
| **Timeout** | Time | The TCP timeout in milliseconds, from 0 to 60000. | 2000 |
| **Auto connect** | On or off | Connects to socketcand when the profile loads. | On |

The machine running socketcand sets the bit rate of the interface, not Profinity.

### Peak CAN adapter

The **Peak Systems CAN Adapter** connects to a Peak CAN to USB adapter through the Peak driver.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **PCAN channel ID** | Choice | The channel of the adapter: USB 01 to USB 16, LAN 01 to LAN 16, or PCI 01 to PCI 16, where PCI is Peripheral Component Interconnect. Auto Discovery fills it in. | USB 01 |
| **PCAN BaudRate** | Choice | 5K, 10K, 20K, 33K, 47K, 50K, 83K, 95K, 100K, 125K, 250K, 500K, 800K, or 1M baud. | 500K baud |

On Linux, a Peak adapter appears as a SocketCAN interface, so use the SocketCAN adapter instead (refer to [CAN bus adapters](index.md)).

### Peak CAN FD adapter

The **Peak Systems CANFD Adapter** connects to a Peak adapter that supports CAN with Flexible Data-rate (CAN FD).
It has the same **PCAN channel ID** as the Peak CAN adapter, and the bit rate parameters in the following table.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Connect with CAN FD** | On or off | Runs the adapter in CAN FD mode. | Off |
| **PCAN BaudRate** | Choice | The classic CAN bit rate, used when **Connect with CAN FD** is off. Same values as the Peak CAN adapter. | 500K baud |
| **PCAN BaudRate FD** | Choice | The CAN FD bit rate, used when **Connect with CAN FD** is on: J2284_4 (500 kbit/s, data 2 Mbit/s) or J2284_5 (500 kbit/s, data 5 Mbit/s). | J2284_4 |

### Ewert CANdapter

The **Ewert CANdapter** adapter connects to an Ewert Energy CANdapter over its USB serial port.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Candapter COM port** | Choice | The USB serial port, such as `COM3` on Windows or `/dev/ttyUSB0` on Linux and macOS. Required. | None |
| **Candapter BaudRate** | Choice | 10K, 20K, 50K, 100K, 125K, 250K, 500K, 800K, or 1M baud. | 500K baud |

### Native SocketCAN

SocketCAN is the CAN interface of the Linux kernel.
The **SocketCAN Adapter** connects to a SocketCAN interface on the machine running Profinity, and is available on Docker and Linux installations only.

| Parameter | Type | Description | Default |
|-----------|----|-------------|---------|
| **Bus name** | Choice | The SocketCAN interface, such as `can0`. | `can0` |

The operating system sets the bit rate of the interface, not Profinity.

For the adapter status colours and the bit rate that every device on the bus must share, refer to [CAN bus adapter troubleshooting](CAN_Bus_Adapter_Troubleshooting.md).
