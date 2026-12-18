---
title: CAN bus adapters
description: "Choose a CAN bus adapter, such as a Prohelion or Tritium CAN to Ethernet bridge, a Peak USB adapter, or SocketCAN, and add it with Auto Discovery."
type: index
owner: Documentation
last_reviewed: 2026-10-28
---

# CAN bus adapters

An adapter connects Profinity to a Controller Area Network (CAN) bus.
Profinity supports the adapters in the following table, and each adapter has its own page with its settings.

| Adapter | Connection |
|---------|------------|
| [Tritium Can to Ethernet Bridge](Tritium_CAN_to_Ethernet_Bridge.md), for Prohelion and Tritium CAN to Ethernet bridges | Ethernet, over UDP or TCP |
| [Prohelion Virtual CAN to Ethernet Bridge](Virtual_CAN_Adapter.md) | Ethernet, relaying to another adapter |
| [SocketCANd Adapter](SocketCANd_Adapter.md), using the [socketcand](https://github.com/linux-can/socketcand) daemon | Ethernet, over TCP |
| [Peak Systems CAN Adapter](Peak_CAN_Adapter.md) | USB, through the Peak driver |
| [Peak Systems CANFD Adapter](Peak_CAN_FD_Adapter.md) | USB, through the Peak driver |
| [Ewert CANdapter](Ewert_CANdapter.md) | USB (COM port) |
| [SocketCAN Adapter](SocketCAN_Adapter.md), the native [SocketCAN](https://docs.kernel.org/networking/can.html) interface | The local operating system, on Docker and Linux installs only |

Native SocketCAN is available only on Linux: when Profinity runs in [Docker](../../Installation/Docker/index.md) or on a Linux host, including a [Linux archive install](../../Installation/Linux_and_macOS_Archive_Installation.md).
A Peak adapter that you plug into a Linux host also appears there as a SocketCAN interface.
On Linux, use the SocketCAN adapter, or the SocketCANd adapter from another machine, instead of the Peak adapter.

Add an adapter with Auto Discovery or manually.
Each adapter page lists the settings that manual configuration asks for.

## Adapter auto discovery

Auto Discovery finds the supported CAN bus adapters that are visible to Profinity.
If an adapter is visible on the network but is not yet in the current [Profile](../../Getting_Started/Profiles.md), a **Discovered** category appears on the **Available Components** screen, which opens from **ADD COMPONENT**.
The category lists every adapter that Profinity can currently see.
An adapter that is missing from the list is not visible to Profinity, or is not discoverable.
Profinity removes an adapter from the list after 10 seconds without seeing it.
Auto Discovery finds a Peak adapter on Windows only, so add it manually on other systems.

<figure markdown>
![The Available Components screen with a Discovered Components section containing one entry, a Peak Systems CANFD Adapter, and the Adapters list.](../../images/add_adapter_autodiscovery.png)
<figcaption>Add an Adapter via AutoDiscovery</figcaption>
</figure>

If a CAN to Ethernet bridge does not appear in the **Discovered** category, refer to [Tritium Can to Ethernet Bridge](Tritium_CAN_to_Ethernet_Bridge.md#troubleshooting).
For the steps to connect a CAN bus, refer to [How to connect to CAN bus](../../How_To_Guides/Connect_to_CAN_Bus.md).

## Adapter status

Once you add an adapter to the Profile, a coloured status indicator appears in the sidebar next to the device name.
Green is the state of a working adapter, and [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md#check-the-component-status) lists every colour.
An adapter that is connected but has no data arriving shows amber, and one that is stopped, or still making its first connection attempt, shows an outline with no fill.
The indicator has no text label, so the colour is the only cue.
Each adapter page has a **Troubleshooting** table for its amber and red states.

## Set the same bit rate on every CAN device

Every device on the CAN bus, including the adapter that connects Profinity, must operate at the same bit rate to communicate.
Prohelion devices ship with a factory default of 500 kbit/s.
This is also the default of the bridge, the Peak adapter and the CANdapter in Profinity.

Prohelion devices support 1 Mbit/s and 500, 250, 125, 100 and 50 kbit/s.
A device changed from the default constrains the rest of the network.

The CAN to Ethernet bridge does not terminate the bus, so terminate the CAN bus with 120 ohm resistors at each end.
Refer to the [bridge DB9 connector datasheet](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Datasheet/DB9_Connector.md).

To change the bit rate of a CAN to Ethernet bridge, set **Bit rate (kbps)** in its firmware settings, as described in [CAN Bridge Configuration](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Bridge_Configuration.md).
