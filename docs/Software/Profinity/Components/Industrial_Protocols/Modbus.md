---
title: Modbus
description: Configure the Modbus Device component to poll coils and registers from a Modbus TCP or RTU slave into Profinity tags, with point map and scaling.
type: component
owner: Documentation
last_reviewed: 2026-11-02
---

# Modbus

The **Modbus Device** component is a Modbus master.
It connects to one Modbus slave over Transmission Control Protocol (TCP) or over a serial line using Remote Terminal Unit (RTU) framing.

It polls the coils and registers you list in its point map and publishes each one as a Profinity tag.
Industrial devices and distributed input/output (I/O) use Modbus.
Profinity acts as a Modbus master only, not as a Modbus slave or server.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Slave["Modbus slave"]
    end
    subgraph Profinity["Profinity"]
        Component["Modbus Device"] --> Tags
    end
    Slave --> Component
```
<figcaption>The Modbus Device component in Profinity polls the coils and registers in its point map from one Modbus slave and publishes each as a Profinity tag</figcaption>
</figure>

!!! info "Licence required"
    The Modbus plugin requires the **Industrial Protocols** licensed component group, and [Install an industrial protocol plugin](Industrial_Protocol_Components.md#install-a-plugin) explains how to obtain, install, and licence it.

Add a Modbus Device to your [Profile](../../Getting_Started/Profiles.md) from the **Industrial Protocols** group of the **AVAILABLE COMPONENTS** list, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).
Add one component for each slave you want to read.
You can change the settings later from the component's **Change Settings** menu action.

## Quick start

You need a Modbus TCP slave that this computer can reach over the network, and its IP address.
To view the dashboard, sign in as a user who can see the component.

1. Select **ADD COMPONENT**, then select **Modbus Device** in the **Industrial Protocols** group.
2. On the **Communications** tab, leave **Connection mode** as **TCP**, and set **Host** to the IP address of the slave.
3. On the **Points** tab, select **New point**, then enter a **Name** and the **Address** of the register. Leave **Table** as **HoldingRegister** and **Data type** as **Word**.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. If **Auto connect** is off, which is its default, select **Connect / Disconnect** from the component's menu to start polling.
6. On the component dashboard, check that **STATUS** shows **Connected** and **CONNECTED** is true.

## Settings

The settings dialog has **Settings**, **Communications**, **Points**, and **Security** tabs.
**Name** is in the **Component identifier** group of the **Settings** tab, with **Tag tree path**, and must be unique within the profile.
The default name is `Modbus Device`.
The **Points** tab holds the [point map](#point-map), and the **Security** tab controls who can see the component, as described in [Restrict a component or collection](../../Administration/Users_and_Access/Component_And_Collection_Security/Restrict_a_Component_or_Collection.md).
Every other setting is on the **Communications** tab, and **Connection mode** decides which of its groups the tab shows.

<figure markdown>
![The Modbus Device settings dialog on its Communications tab in TCP mode, with the Communications group holding the connection mode, unit ID, polling and reconnect timings, and Auto connect, followed by the TCP settings group with Host and Port](../../images/modbus-device-settings.png)
<figcaption>Modbus Device communications settings in TCP mode</figcaption>
</figure>

The **Communications** group applies in both modes.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Connection mode** | **Communications** | Choice | `TCP` | `TCP` or `RTU`. Selects whether the tab shows the **TCP settings** group or the **Serial settings** group. The profile file holds `Tcp` or `Rtu`. |
| **Unit ID** | **Communications** | Whole number | `1` | The Modbus unit (slave) address. Between `0` and `255`. |
| **Poll interval (ms)** | **Communications** | Time | `1000` | How often Profinity reads the point map, in milliseconds. Between `50` and `600000`. |
| **Request timeout (ms)** | **Communications** | Time | `1000` | How long Profinity waits for the slave to answer a request, in milliseconds. Between `50` and `60000`. |
| **Reconnect delay (ms)** | **Communications** | Time | `2000` | How long Profinity waits between connection attempts, in milliseconds. Between `0` and `600000`. |
| **Auto connect** | **Communications** | On or off | Off | Connects automatically when the profile loads. Off by default, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md#the-auto-connect-switch). |

With **Auto connect** on, Profinity keeps trying to connect when the device is down at start and after a connection is lost, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md). With **Auto connect** off, it connects only after you switch the component on.

With **Connection mode** set to `TCP`, the **TCP settings** group follows.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Host** | **TCP settings** | Text | `127.0.0.1` | The IP address of the slave. Required. |
| **Port** | **TCP settings** | Whole number | `502` | The TCP port. Between `1` and `65535`. |

With **Connection mode** set to `RTU`, the **Serial settings** group takes the place of **TCP settings**.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Serial port** | **Serial settings** | Choice | Empty | The serial port the slave is connected to. Required for RTU. |
| **Baud rate** | **Serial settings** | Whole number | `9600` | The serial baud rate. |
| **Parity** | **Serial settings** | Choice | `None` | The serial parity. |
| **Data bits** | **Serial settings** | Whole number | `8` | `7` or `8`. |
| **Stop bits** | **Serial settings** | Choice | `One` | The number of stop bits. |

Match the serial settings to those configured on the slave.
If they differ, the slave does not answer.

### Point map

The point map lists the coils and registers to read.
Each row becomes one tag.
This component has no **Browse** button, because a Modbus device does not publish a register list.
For folders, refer to [Industrial protocol components](Industrial_Protocol_Components.md#point-map).

| Column | Type | Default | Description |
|---|---|---|---|
| **Name** | Text | None | The name of the tag under the component's `Points` tags. It must be unique in its folder. Another folder can use the same name. |
| **Table** | Choice | `HoldingRegister` | The Modbus table to read: `Coil`, `DiscreteInput`, `HoldingRegister` or `InputRegister`. |
| **Address** | Whole number | `0` | The zero-based protocol address. Register `40001` in a one-based manufacturer's manual is address `0` of the holding registers. |
| **Data type** | Choice | `Word` | How Profinity decodes the value: `Boolean`, `Word`, `SignedWord`, `Dword`, `SignedDword` or `Real`. |
| **Scale** | Decimal number | `1` | Profinity multiplies each read by this factor and divides each write by it. |
| **Writable** | On or off | Off | Allows Profinity to write the value from the tag. |
| **Unit** | Text | None | An optional unit label for the tag. |

Profinity reads registers as big-endian values.
`Word` and `SignedWord` use one register.
`Dword`, `SignedDword` and `Real` use two consecutive registers starting at the address, with the first register holding the high word.

The component has no word-swap option, so a device that sends the low word first returns wrong 32-bit values.
`Real` is a 32-bit floating point value.

Use **Scale** for devices that report fixed-point values.
For example, a temperature held as tenths of a degree uses a scale of `0.1`.

A `Coil` or `DiscreteInput` row always reads a single on/off bit, and its **Data type** is not used.
A `Boolean` row on a `HoldingRegister` or `InputRegister` table reads one register and is true when the register is not zero.

Profinity writes only to the `HoldingRegister` and `Coil` tables.
`DiscreteInput` and `InputRegister` points are always read-only, even if **Writable** is on.

!!! warning "Writing to a device"
    Leave **Writable** off for any point that Profinity should only monitor, because a write changes the device.

## Dashboard

The component dashboard shows the connection **STATUS** (Connected, Not connected; retrying, or Disconnected) and whether the device is **CONNECTED**. **Disconnected** means polling has not started. **Not connected; retrying** means polling has started and the device is not connected yet. If the status is **Disconnected**, check the [Log](../../Administration/Logs_Config.md).
It also shows the number of values read (**RECEIVED**) and values written (**SENT**).
Use the **Connect / Disconnect** menu action to start or stop polling manually.
Viewing the dashboard needs you to be signed in and allowed to see this component, as described under [Component and collection security](../../Administration/Users_and_Access/Component_And_Collection_Security/index.md).

Polled values behave like any other tag, so they can be shown on a [dashboard](../Dashboard/Dashboard_Component.md), logged, watched by a rule, or read by a script.

## Example

This example is for illustration.
It reads a temperature held as tenths of a degree from a holding register, and switches a pump through a coil, on a Modbus TCP slave.
Add it under `components:` in the `profile.yaml` file of the profile.

```yaml
- component:
    type: ModbusDevice
    id: ModbusDevice1
    name: Pump Controller
    tagTreeParentPath: /
    connectionMode: Tcp
    host: SLAVE_IP_ADDRESS
    port: 502
    unitId: 1
    pollIntervalMilliseconds: 1000
    requestTimeoutMilliseconds: 1000
    reconnectDelayMilliseconds: 2000
    autoConnect: true
    points:
    - name: Temperature
      table: HoldingRegister
      address: 0
      dataType: Word
      scale: 0.1
      writable: false
      unit: °C
    - name: PumpRunning
      table: Coil
      address: 0
      writable: true
```

Replace `SLAVE_IP_ADDRESS` with the IP address of your Modbus slave.
Profinity fills in a missing or duplicate `id`, and a missing `tagTreeParentPath` (set to `/`), when it loads the profile, so you can leave them out. Set `name`, the connection settings and `points`. `type` names the component kind, so keep it as shown.
Each value is a setting from the [Settings](#settings) or a column from the [Point map](#point-map).

## Troubleshooting

If a point cannot be read, its tag is marked as bad quality.
Check the usual causes in this table before reading the [Log](../../Administration/Logs_Config.md) for the reason.

| What you see | Cause | What to do |
|---|---|---|
| The point is marked as bad quality. | The **Address** is one higher or lower than the device manual states. | Use the zero-based protocol address. Register `40001` in a one-based manual is address `0` of the holding registers. |
| The point is marked as bad quality. | The **Unit ID** differs from the slave. | Set **Unit ID** to the slave's unit address. |
| The point is marked as bad quality. | The serial settings differ from the slave. | Match **Baud rate**, **Parity**, **Data bits** and **Stop bits** to those configured on the slave. |
| The point is marked as bad quality. | The **Data type** does not match the register. | Choose the data type that matches the register. |

Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md) for how the Log records failed reads and recovery.
