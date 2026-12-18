---
title: EtherNet/IP
description: Configure the EtherNetIP PLC component to poll Allen-Bradley CIP tags into Profinity tags, with CIP path, PLC kind and data type settings.
type: component
owner: Documentation
last_reviewed: 2026-11-02
---

# EtherNet/IP

The **EtherNetIP PLC** component is a Common Industrial Protocol (CIP) tag client for Allen-Bradley (Rockwell) programmable logic controllers (PLCs).
It connects to one PLC and polls the PLC tags you list in its point map.
It publishes each one as a Profinity tag.
It supports ControlLogix, CompactLogix, Micro800, PLC-5, and SLC controllers.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        PLC["Allen-Bradley PLC"]
    end
    subgraph Profinity["Profinity"]
        Component["EtherNetIP PLC"] --> Tags
    end
    PLC --> Component
```
<figcaption>The EtherNetIP PLC component in Profinity polls the PLC tags in its point map from one PLC and publishes each as a Profinity tag</figcaption>
</figure>

!!! info "Licence required"
    The EtherNet/IP plugin requires the **Industrial Protocols** licensed component group, and [Install an industrial protocol plugin](Industrial_Protocol_Components.md#install-a-plugin) explains how to obtain, install, and licence it.

Add an EtherNetIP PLC to your [Profile](../../Getting_Started/Profiles.md) from the **Industrial Protocols** group of the **AVAILABLE COMPONENTS** list, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).
Add one component for each PLC you want to read.
You can change the settings later from the component's **Change Settings** menu action.

You list each PLC tag by name in the point map.
The component does not browse the PLC's CIP objects to discover tags for you. On a ControlLogix, CompactLogix or Micro800 controller, **Browse** reads the PLC's tag symbol list instead.

## Quick start

**You need** the **Industrial Protocols** licensed component group, as described in [Install an industrial protocol plugin](Industrial_Protocol_Components.md#install-a-plugin), and network access to the PLC.

1. Select **ADD COMPONENT**, then select **EtherNetIP PLC** in the **Industrial Protocols** group.
2. On the **Communications** tab, set **Gateway** to the IP address of the PLC, or of the gateway module that the PLC sits behind. The default is `127.0.0.1`.
3. Check that **PLC kind** matches your controller, and keep **CIP path** at `1,0` for a CPU in slot 0 of the same chassis.
4. On the **Points** tab, select **New point**, enter a **Name** and a **PLC tag**, and set its **Data type** to match the PLC tag. The default is `Dword`.
5. Select **ADD COMPONENT** at the bottom of the dialog, or **SAVE** when you change an existing component.
6. If **Auto connect** is off, which is its default, switch the component on with the **Connect / Disconnect** menu action.
7. On the component dashboard, check that **STATUS** shows **Connected** and **CONNECTED** is true, and that the tags under `Points` show values rather than bad quality.

## Settings

The settings dialog has **Settings**, **Communications**, **Points**, and **Security** tabs.
**Name** is in the **Component identifier** group of the **Settings** tab, with **Tag tree path**, and must be unique within the profile.
The default name is `EtherNetIP PLC`.
The **Points** tab holds the [point map](#point-map), and the **Security** tab controls who can see the component, as described in [Restrict a component or collection](../../Administration/Users_and_Access/Component_And_Collection_Security/Restrict_a_Component_or_Collection.md).
Every other setting is in the **Communications** group of the **Communications** tab.

<figure markdown>
![The EtherNetIP PLC settings dialog on its Communications tab, with the Communications group holding the gateway, CIP path, PLC kind, polling and reconnect timings, and Auto connect](../../images/ethernet-ip-plc-settings.png)
<figcaption>EtherNetIP PLC communications settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Gateway** | **Communications** | Text | `127.0.0.1` | The IP address of the PLC, or of the gateway module that the PLC sits behind. Required. |
| **CIP path** | **Communications** | Text | `1,0` | The route to the PLC's central processing unit (CPU), as comma-separated values. |
| **PLC kind** | **Communications** | Choice | `ControlLogix` | The family of PLC: `ControlLogix`, `CompactLogix`, `Micro800`, `PLC-5` or `SLC`. |
| **Poll interval (ms)** | **Communications** | Time | `1000` | How often Profinity reads the point map, in milliseconds. Between `50` and `600000`. |
| **Request timeout (ms)** | **Communications** | Time | `1000` | How long Profinity waits for the PLC to answer a request, in milliseconds. Between `50` and `60000`. |
| **Reconnect delay (ms)** | **Communications** | Time | `2000` | How long Profinity waits between connection attempts, in milliseconds. Between `0` and `600000`. |
| **Auto connect** | **Communications** | On or off | Off | Connects to the PLC automatically when the profile loads. Off by default, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md#the-auto-connect-switch). |

Profinity sends the **CIP path** to the PLC as you enter it:

- The default `1,0` is the backplane (`1`) and slot `0`. For a CPU in slot 2 of the same chassis, enter `1,2`.
- Leave it empty to send no path.
- For a CPU reached through a bridge module, enter the route as pairs of port and address, one pair for each hop.
- For a PLC-5 or SLC controller, Profinity sends the CIP path on every read when it is not blank, including the default `1,0`.
- Micro800 controllers ignore this setting while **Browse** reads the PLC's tag symbol list.

With **Auto connect** on, Profinity keeps trying to connect when the PLC is down at start and after a connection is lost, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md). With **Auto connect** off, it connects only after you switch the component on.

### Point map

The point map lists the PLC tags to read.
Each row becomes one tag.

For folders and **Browse**, refer to [Industrial protocol components](Industrial_Protocol_Components.md#point-map).
On a ControlLogix, CompactLogix or Micro800 controller, select **SAVE** in the component settings, then wait until the PLC is connected before **Browse** lists its tags.
A PLC-5 or SLC has no symbol list, so type the file address, for example `N7:0`.

| Column | Description |
|---|---|
| **Name** | The name of the tag under the component's `Points` tags. It must be unique in its folder. Another folder can use the same name. |
| **PLC tag** | The tag name in the PLC. Required for every named point. For ControlLogix, CompactLogix and Micro800 this is the Logix tag name. For PLC-5 and SLC it is the file and element, for example `N7:0`. |
| **Data type** | How Profinity reads the value: `Boolean`, `Word`, `SignedWord`, `Dword` (the default), `SignedDword` or `Real`. |
| **Writable** | Allows Profinity to write the PLC tag from the Profinity tag. Off by default. |
| **Unit** | An optional unit label for the tag. |

The data types map to the element size in the PLC, and to the type of the Profinity tag.

| Data type | Size | Profinity tag |
|---|---|---|
| `Boolean` | 1 byte | Boolean |
| `Word` / `SignedWord` | 2 bytes (unsigned / signed) | Integer |
| `Dword` / `SignedDword` | 4 bytes (unsigned / signed) | Integer |
| `Real` | 4 bytes (floating point) | Number |

Choose a data type that matches the PLC tag's type, otherwise the value is misread.
Each row reads one element of the size given for its data type.

!!! warning "Writing to a PLC"
    A write can change the controlled process, so turn **Writable** on only for tags that Profinity must set.

## Dashboard

The component dashboard shows the connection **STATUS** and whether the PLC is **CONNECTED**.
It also shows the number of values read (**RECEIVED**) and values written (**SENT**).
Use the **Connect / Disconnect** menu action to start or stop polling manually.
Viewing the dashboard requires the **Security administration** permission, described under [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

Polled values behave like any other tag, so they can be shown on a [dashboard](../Dashboard/Dashboard_Component.md), logged, watched by a rule, or read by a script.

## Example

This example is for illustration.
It reads a motor speed and a run status from a ControlLogix PLC with its CPU in slot 0 of the same chassis.
Add it under `components:` in the `profile.yaml` file of the profile.

```yaml
- component:
    type: EtherNetIpPlc
    id: EtherNetIpPlc1
    name: Line 1 PLC
    tagTreeParentPath: /
    gateway: PLC_IP_ADDRESS
    cipPath: "1,0"
    plcKind: ControlLogix
    pollIntervalMilliseconds: 1000
    requestTimeoutMilliseconds: 1000
    reconnectDelayMilliseconds: 2000
    autoConnect: true
    points:
    - name: MotorSpeed
      tagName: Motor_Speed
      dataType: Real
      writable: false
      unit: rpm
    - name: MotorRunning
      tagName: Motor_Run
      dataType: Boolean
      writable: false
```

Replace `PLC_IP_ADDRESS` with the IP address of your PLC.
Each value is a setting from the [Settings](#settings) or a column from the [Point map](#point-map).
The `tagName` value is the **PLC tag** column.
Profinity fills in a missing or duplicate `id`, and a missing `tagTreeParentPath` (set to `/`), when it loads the profile, so you can leave them out. `type` names the component kind, so keep it as shown.

## Troubleshooting

If a point cannot be read, its tag is marked as bad quality.
Check the usual causes in this table before reading the [Log](../../Administration/Logs_Config.md) for the reason.

| What you see | Cause | What to do |
|---|---|---|
| The point is marked as bad quality. | The **PLC tag** name does not exist in the PLC. | Enter the tag name as it appears in the PLC. |
| The point is marked as bad quality. | The **Data type** does not match the PLC tag's type. | Choose the data type that matches the PLC tag's type. |
| The point is marked as bad quality. | The **CIP path** does not lead to the CPU. | Enter the route to the CPU, as described under the settings table. |
| The point is marked as bad quality. | The **PLC kind** does not match the controller. | Select the family of the controller. |

Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md) for how the Log records failed reads and recovery.
