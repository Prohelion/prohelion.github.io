---
title: Industrial protocols
description: Install the BACnet, EtherNet/IP, Modbus, OPC UA or S7 plugin, compare what each component connects to, and see how a point map row identifies a value.
type: concept
owner: Documentation
last_reviewed: 2026-11-02
---

# Industrial protocols

Profinity connects to the industrial systems a site already runs through a set of protocol plugins.
Each plugin brings data in as ordinary Profinity tags, and the Open Platform Communications Unified Architecture (OPC UA) plugin can also expose Profinity's tag tree to third-party clients.
The plugins are an add-on to the standard Profinity installation, and they need the Industrial Protocols licence.
Each plugin has its own page describing its settings and point map.

## Plugins

| Plugin | Role | Typical use |
|---|---|---|
| [BACnet](BACnet.md) | Building Automation and Control Networks (BACnet) over IP client that polls values into Profinity tags | Building automation and heating, ventilation, and air conditioning (HVAC) systems |
| [EtherNet/IP](EtherNet_IP.md) | Common Industrial Protocol (CIP) tag client that polls values into Profinity tags | Rockwell programmable logic controllers (PLCs) such as ControlLogix, CompactLogix, Micro800, PLC-5 and SLC |
| [Modbus](Modbus.md) | TCP and Remote Terminal Unit (RTU) master that polls values into Profinity tags | Industrial devices and distributed input/output (I/O) |
| [OPC UA Client](OPC_UA_Client.md) | Client that polls values from a remote OPC UA server into Profinity tags | Enterprise and supervisory control and data acquisition (SCADA) system integration |
| [OPC UA Server](OPC_UA_Server.md) | Read-only server that exposes Profinity's tag tree to third-party OPC UA clients | Enterprise and SCADA system integration |
| [S7](S7.md) | S7comm (Siemens S7 communication) client that polls values into Profinity tags | Siemens PLCs such as S7-300, S7-400, S7-1200 and S7-1500 |

The Open Platform Communications Unified Architecture (OPC UA) plugin has one page for each component, and [OPC UA certificates](OPC_UA_Client.md#opc-ua-certificates) covers the certificate folders that both components use.

## Install a plugin

The plugins are an add-on to the standard Profinity installation.
Each one brings data in as ordinary Profinity tags, and the Open Platform Communications Unified Architecture (OPC UA) plugin can also expose Profinity's tag tree to third-party clients.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Device["Industrial device"]
    end
    subgraph Profinity["Profinity"]
        Component["Protocol component"] --> Tags
        Tags --> Server["OPC UA Server"]
    end
    subgraph Third["OPC UA client"]
        Client["Third-party client"]
    end
    Device --> Component
    Server --> Client
```
<figcaption>Each protocol component polls values from an industrial device into Profinity tags, and the OPC UA Server exposes the tag tree to third-party OPC UA clients</figcaption>
</figure>

You need an edition with the **Industrial Protocols** licensed component group, which is an add-on to your Desktop, Server, or Enterprise edition, and the **Modify plugins** permission.
Installing a plugin makes its components available only with that group.

1. [Contact Prohelion](https://www.prohelion.com/contact-us/) to arrange access to the protocols you need. Prohelion supplies the plugins on request.
2. Select **ADMIN** in the side menu and open the **Components & Plugins** pill.
3. Install each plugin from its `.zip` or `.nupkg` package, as described in [Install and manage plugins](../../Administration/Install_and_Manage_Plugins.md). A plugin's components appear in the **AVAILABLE COMPONENTS** list once the plugin is installed.
4. Add its components from the **Industrial Protocols** group, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).

To check that it worked, confirm that **Licensed component groups** in [Licensing](../../Licensing.md) lists the **Industrial Protocols** group, and that the plugin's components appear in the **Industrial Protocols** group of the **AVAILABLE COMPONENTS** list.
With every protocol plugin installed, the group lists six components.

<figure markdown>
![The Available Components screen filtered to the Industrial Protocols group, listing BACnet Device, EtherNetIP PLC, Modbus Device, OPC UA Client, OPC UA Server, and S7 PLC](../../images/industrial-protocols-catalogue-group.png)
<figcaption>The Industrial Protocols group with every protocol plugin installed</figcaption>
</figure>

Then open the page for your protocol from the [Industrial protocols](index.md) list to configure it.

## Components

Every protocol component has **Auto connect** off by default.
The components, what they connect to, and how a point map row identifies a value are:

| Plugin | Component | Connects to | A point map row identifies a value by |
|---|---|---|---|
| BACnet | **BACnet Device** | One BACnet device, over BACnet/IP only and not BACnet Master-Slave/Token-Passing (MS/TP) | **Object type** and **Instance** |
| EtherNet/IP | **EtherNetIP PLC** | One PLC | **PLC tag** |
| Modbus | **Modbus Device** | One Modbus slave, over TCP or over a serial line using RTU framing | **Table** and **Address** |
| OPC UA | **OPC UA Client** | A remote OPC UA server | **NodeId** |
| OPC UA | **OPC UA Server** | Listens for OPC UA clients | Not applicable, because it exposes the readable scalar tags in the profile's tag tree |
| S7 | **S7 PLC** | One PLC | **Area** and **Offset**, and **DB number** when the area is `DataBlock` |

For a Siemens S7-1200 or S7-1500, the S7 plugin reads absolute addresses, and the OPC UA client reads symbolic tags by name from the PLC's own OPC UA server.

## Point map

The **Points** tab of the component settings is where you choose what the component polls.
It has **New point**, **New folder**, and **Remove** buttons, and a **Browse** button on the components that can list their device's points, above a table of the points in the folder you have selected.
Once the map has folders, a tree of the folders under **Points** appears beside the table.

<figure markdown>
![The Points tab of an OPC UA Client settings dialog before the component is connected, with a Not connected notice, the New point, New folder, Remove, and Browse buttons, a search box, and an empty points table](../../images/component-points-tab.png)
<figcaption>The Points tab of a new component</figcaption>
</figure>

A point can sit directly under **Points**, or inside a folder.
Its tag path is the component name, then `Points`, then any folders, then the point name.
Different folders can use the same point name.
A name must be unique among the points in one folder.
A folder or point name is one part of a tag path, so it cannot be blank, `meta`, `.` or `..`, or contain `/` or `\`.
Profinity removes spaces at the start or end of a name.
Capitals matter, so `Speed` and `speed` are two different points.
A folder can be empty.
When you save the component settings, Profinity checks the table and lists each point that needs fixing, such as a repeated name, an invalid name, or an address with no name.

**New folder** and **New point** add rows by hand.
**Remove** deletes the points you tick in the table.
Double-click a point to edit it.
Added and removed points take effect when you save the component settings.

**Browse** is the same action on every protocol that publishes a point list.
The component plugs that list into this tab.
**Browse** stays unavailable until the component is connected, and it uses the connection last saved.
Until then, the tab shows a **Not connected** notice.
Create the component, connect it, and then return to the tab to browse.
The device that gets listed is the one at the address last saved.

Modbus does not publish a register list, and S7 does not publish the variables inside a data block, so those components have no **Browse** button.
You add those points by hand.

The OPC UA client lists the server's nodes.
The BACnet device lists its objects, grouped by object type.
An EtherNetIP PLC lists its tags when it is a ControlLogix, CompactLogix or Micro800 controller.
A PLC-5 or SLC has no symbol list, so **Browse** stays unavailable and you type the file address, for example `N7:0`.

Opening **Browse** does not add points and does not read their values.
Select a device folder or point, then **Add**, to copy it into the folder that is open in your map.

**Add** copies a selected folder with the folders inside it.
**Add** skips a point whose address is already in the map.
If the point name is already used in the destination folder, Profinity adds a number to the new name.

## How polled values behave

Once polled, a value from any of these protocols behaves the same as a tag from a CAN device.
A [dashboard](../../Customising_Profinity/Dashboards/index.md) that you build can show it, a [collection](../../Tags/Collections/index.md) can include it, a rule can watch it, and a [script](../../Developing_with_Profinity/Scripting/index.md) can read it.
Each component's own page describes the dashboard that the component shows for itself.
Viewing that dashboard needs the **Security administration** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).
The polling components of all five plugins connect, retry, and log failures in the way described in [Connections and reconnecting](../Connections_and_Reconnecting.md).

To build your own component instead, refer to [Custom Components](../../Developing_with_Profinity/Custom_Components/index.md) for how a compiled plugin compares with a Custom Component pack, and to [Component Pack CLI](../../Developing_with_Profinity/SDK/Component_Pack_CLI.md).
