---
title: Prohelion Virtual CAN Bus Adapter
description: "Add a Virtual CAN Bridge that relays CAN traffic between Profinity adapters and bridge clients over TCP or UDP, with V1 and V2 protocol support."
type: component
owner: Documentation
last_reviewed: 2026-10-14
---

# Prohelion Virtual CAN Bus Adapter

You add the Prohelion Virtual CAN Bus Adapter to a [Profile](../../Getting_Started/Profiles.md) as the **Prohelion Virtual CAN to Ethernet Bridge** component.
It is in the **Adapters** group.
It relays Controller Area Network (CAN) traffic between the other CAN adapters in the Profile and any client that connects to it.
To those clients, it looks like a Tritium or Prohelion [CAN to Ethernet bridge](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/index.md).
Use it to run tools built for the Tritium and Prohelion bridges, such as the bridge configuration and firmware tools, when no physical bridge is present.

<figure markdown>
```mermaid
flowchart LR
    subgraph Client["Bridge client"]
        Tool["Bridge tool"]
    end
    subgraph Profinity["Profinity"]
        Virtual["Virtual CAN adapter"] <--> Adapter["Peak or SocketCAN adapter"]
    end
    subgraph Hardware["Hardware"]
        Bus["CAN network"]
    end
    Tool <--> Virtual
    Adapter <--> Bus
```
<figcaption>A bridge client connects to the Virtual CAN adapter, which relays traffic in both directions through a Peak or SocketCAN adapter to the physical CAN network</figcaption>
</figure>

A different CAN adapter, such as a SocketCAN or Peak USB adapter, connects Profinity to the CAN network.
The Virtual Adapter has no setting that selects its partner adapter.
It forwards traffic between itself and every other active CAN adapter in the Profile.
Add the [Peak or SocketCAN adapter](index.md) to the same Profile first.


## Quick start

You need a Peak or SocketCAN adapter in the same profile, added first, so the bridge has a CAN network to relay.
Selecting the component opens its settings dialog on the **Settings** tab, with the defaults filled in.

1. Select **ADD COMPONENT**, then select **Prohelion Virtual CAN to Ethernet Bridge** in the **Adapters** group.
2. Check that **Network adapter** shows the interface that your clients can reach. Profinity selects the first available multicast interface by default.
3. Check that **Bus number** is not used by another bridge in the profile. The default is 13.
4. Select **ADD COMPONENT** at the bottom of the dialog. **Auto connect** is on by default, so the adapter starts when the profile loads.
5. Check that the adapter's status reads **Connected** while CAN traffic flows, or **No CAN traffic** if no CAN packet has arrived for 5 seconds.

A short clip shows these steps, from the side menu to the new adapter's status.

<figure markdown>
<video controls muted preload="metadata" width="100%">
  <source src="../../video/add-a-component.mp4" type="video/mp4">
  Your browser does not support the video tag. The steps are written out above.
</video>
<figcaption>Adding a Prohelion Virtual CAN to Ethernet Bridge</figcaption>
</figure>

??? note "Transcript"
    Add a Prohelion Virtual CAN to Ethernet Bridge

    1. Expand the side menu.
    2. Select ADD COMPONENT.
    3. Select ADAPTERS to show the Adapters group.
    4. Select Prohelion Virtual CAN to Ethernet Bridge.
    5. Check that Network adapter shows an interface your clients can reach.
    6. Check that Bus number is not used by another bridge. The default is 13.
    7. Select ADD COMPONENT at the bottom of the dialog.
    8. Open the new adapter from the ADAPTERS group.
    9. The status reads No CAN traffic until a CAN packet arrives.

## Settings

The settings dialog shows **Component identifier**, then the **Bridge settings** and **Connection settings** groups.
To relay traffic, add a Virtual Adapter to the Profile after the adapter for the physical CAN network.

<figure markdown>
![The Prohelion Virtual CAN to Ethernet Bridge settings dialog on its Settings tab, with the Component identifier, Bridge settings, and Connection settings groups above the ADD COMPONENT and RELOAD buttons](../../images/add_component_properties.png)
<figcaption>Prohelion Virtual CAN to Ethernet Bridge settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Network protocol** | **Bridge settings** | Choice | `TCP` | `TCP` or `UDP`. UDP is always available, even when TCP is running. |
| **Bridge protocol version** | **Bridge settings** | Choice | `All` | `V1` or `V2` matches the bridge firmware release, as described in [Virtual CAN adapter protocol and client support](#protocol-and-client-support). `All` speaks both protocols. |
| **Network adapter** | **Bridge settings** | Choice | The first available multicast interface | The network interface on which the Virtual Bridge runs. |
| **Bus number** | **Bridge settings** | Whole number | 13 | The bus number of the bridge. Profinity limits it to 0 to 13 for `V1` or `All`, because the version 1 protocol allows only a 4-bit bus number. For `V2` it accepts 0 to 32767. |
| **UDP TTL** | **Bridge settings** | Whole number | 128 | The time to live of the UDP packets that Profinity transmits, from 1 to 1024. |
| **Auto connect** | **Connection settings** | On or off | On | Enables the adapter when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |

The Virtual CAN Bridge runs inside Profinity, so the operating system of that machine sets its IP address.
The bridge configuration tools and Profinity cannot change the address remotely.
Profinity can only select the network interface.

!!! warning "Two bridges with the same bus number relay data between each other"
    Two bridges with the same bus number on one network relay data from one bridge to the other.
    This joins two separate CAN bus networks into one virtual bus over Ethernet.
    Two bridges on the same CAN bus that are also on the same Ethernet network form a cyclic network.
    Give each bridge a unique bus number unless you are joining two buses deliberately.
    Refer to [Network Topologies](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/Network_Topologies.md) and the [bus number guidance](CAN_Bus_Adapter_Settings.md#tritium-can-to-ethernet-bridge) for the physical bridge.

## Tags

The adapter publishes eight tags under its component path: `Properties/IsDesiredConnected`, `Properties/Settings/Name`, `Properties/State/Controller/CurrentStateName`, `Properties/Status`, `Properties/StatusColourText`, `Properties/StatusMessage`, `Properties/TotalMessagesReceived` and `Properties/TotalMessagesSent`.

## Protocol and client support

The Virtual CAN Bridge speaks both the V1 and V2 Tritium and Prohelion bridge protocols, and it accepts several clients at once.
These two abilities let it replace a physical CAN to Ethernet bridge in cases where its firmware version or its single TCP connection limits that bridge.

### Multi-protocol support

Tritium and Prohelion CAN to Ethernet bridges have two major firmware releases, V1 and V2.
The two releases speak different protocols.
They also differ in the width of the bus identifier: 4 bits for V1 and 16 bits for V2, and Profinity accepts bus numbers from 0 to 32767 for V2, as set out in [CAN-UDP Bridging](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Ethernet_Interface/CAN_UDP_Bridging.md).
Refreshing the firmware of a V1 bridge updates it to V2, but many bridges remain on V1 firmware.

Tritium software tools shipped in either a V1 or a V2 variant.
A V1 tool cannot talk to a V2 bridge.
The [Fundamentals](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Fundamentals.md) page recommends using the tools that match the bridge version.

The Virtual Bridge resolves this by speaking both protocols at once, which is the `All` option of the **Bridge protocol version** setting.
It presents itself as two bridges, one V1 and one V2.
A tool then finds the bridge version that it can speak to.

<figure markdown>
```mermaid
flowchart LR
    subgraph Clients["Bridge tools"]
        V1["V1 tool"]
        V2["V2 tool"]
    end
    Virtual["Virtual CAN adapter"]
    V1 --> Virtual
    V2 --> Virtual
```
<figcaption>A V1 tool and a V2 tool both connect to one Virtual CAN adapter, which presents itself as a V1 bridge and a V2 bridge</figcaption>
</figure>

The Virtual Bridge also lets a physical V1 bridge talk to tools designed for the V2 protocol.
In this scenario, the Virtual Adapter sits in front of a Tritium V1 bridge and routes its traffic.
The bridge can then communicate with tools that support the V2 protocol.

<figure markdown>
```mermaid
flowchart LR
    subgraph Clients["Bridge tool"]
        Tool["V2 tool"]
    end
    subgraph Profinity["Profinity"]
        Virtual["Virtual CAN adapter"] --> Adapter["Tritium bridge adapter"]
    end
    subgraph Hardware["Hardware"]
        Bridge["Tritium V1 bridge"]
    end
    Tool --> Virtual
    Adapter --> Bridge
```
<figcaption>A tool that speaks the V2 protocol connects to the Virtual CAN adapter, which routes its traffic to a Tritium V1 bridge</figcaption>
</figure>

### Multi-client support {#multi-client-tcp-support}

The physical bridge handles a single TCP connection at a time, so a second TCP connection fails.
UDP is the alternative for several clients.
The Virtual Bridge handles multiple clients at once.

It can therefore act as a TCP CAN bridge server, where many clients connect over TCP and keep the connection open to receive CAN data.
This suits real-time CAN monitoring in remote locations.

<figure markdown>
```mermaid
flowchart LR
    subgraph Clients["TCP clients"]
        Many["Several clients"]
    end
    Virtual["Virtual CAN adapter"]
    Many --> Virtual
```
<figcaption>Several clients connect over TCP to one Virtual CAN adapter and keep their connections open</figcaption>
</figure>

## Example

This example is a Virtual CAN Bridge for a Profile that already has an adapter for the physical CAN network.
In the product, add it with **ADD COMPONENT** by choosing **Prohelion Virtual CAN to Ethernet Bridge**, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md). To add it in the file instead, follow the next step.
Add this list item under the existing `components:` key in the `profile.yaml` file of the Profile, in the folder named after the Profile inside the `profiles` folder of the [artefacts directory](../../Installation/Artifacts_Directory.md), with the same indentation as the other items.

```yaml
- component:
    type: ProhelionVirtualAdapter
    name: Prohelion Virtual CAN to Ethernet Bridge
    protocol: TCP
    tritiumProtocolVersion: All
    networkInterface: YOUR_NETWORK_INTERFACE
    busNo: 5
    udpTTL: 128
    autoConnect: true
```

Replace `YOUR_NETWORK_INTERFACE` with the name of the network interface that the clients can reach, as listed in the **Network adapter** setting.
The bus number `5` is an example, so choose a number that no other bridge on the network uses. When the adapter runs, its status reads **Connected**, or **No CAN traffic** if no CAN packet has arrived for 5 seconds.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| A client cannot connect to the Virtual Adapter | The **Network adapter** is not the interface that the client can reach. | Check that the **Network adapter** is the interface that the client can reach. |
| A client cannot connect to the Virtual Adapter | The client speaks a protocol version that the **Bridge protocol version** does not cover. | Check that the client's protocol version is covered by the **Bridge protocol version**. |
| The status reads **No CAN traffic** | The usual cause is that no CAN traffic is coming from the bridged adapter. | Check the adapter that is bridged onto this bus. |

For how the Virtual Bridge speaks both the V1 and V2 bridge protocols and serves several clients at once, refer to [Virtual CAN adapter protocol and client support](#protocol-and-client-support).

For the physical adapters that the Virtual Adapter relays to, refer to [CAN bus adapters](index.md).
For the bridge that the Virtual Adapter imitates, refer to the [CAN to Ethernet bridge documentation](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/User_Manual/index.md).
