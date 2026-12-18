---
title: Siglent Power Supply
description: "Connect Profinity to a Siglent programmable power supply over the network to charge a battery pack, with its address, port, channel, and output limits."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# Siglent Power Supply

The **Siglent Power Supply** component lets Profinity control a Siglent programmable power supply, such as the SPD3303X-E.
A Prohelion Battery Management Unit (BMU) in the same Profile then charges the pack through it.
It sits in the **Chargers & Power Supplies** group.
Profinity sends the supply Standard Commands for Programmable Instruments (SCPI) commands over a Transmission Control Protocol (TCP) connection.
Its default limits match the 32 V, 3.2 A output of one SPD3303X-E channel.
To compare it with the other chargers, refer to [Chargers and power supplies](index.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Profinity["Profinity"]
        BMU["Prohelion BMU"] --> Component["Siglent Power Supply"]
    end
    subgraph Hardware["Hardware"]
        Supply["Siglent supply"]
    end
    Component --> Supply
```
<figcaption>The Prohelion BMU supplies pack data to the Siglent Power Supply component in Profinity, which sends charge commands to the supply over TCP</figcaption>
</figure>

<figure markdown>
![Close-up of a two-channel power supply display: CH1 set to 32.00 V with 31.99 V and 0.00 A output, and CH2 set to 12.00 V with 12.00 V and 0.42 A output, both switched on.](../../images/SiglentCharger.png)
<figcaption>A Siglent SPD3303X-E power supply</figcaption>
</figure>

## Quick start

You need a Prohelion BMU in the Profile with **Control pack** on, and the IP address and TCP port of the supply.
To use the charging controls you also need the **Control charging** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

1. Select **ADD COMPONENT**, then select **Siglent Power Supply** in the **Chargers & Power Supplies** group.
2. Set **Charger IP address** to the IP address of the supply.
3. Set **Charger port** to the port the supply listens on.
4. Set **Channel ID** to the output channel connected to the pack, `1` or `2`.
5. Set **Charger voltage limit**, **Charger current limit**, and **Charger power limit** to the maximum output of that channel.
6. Set **Supply voltage limit** and **Supply current limit** to the rating of the wall circuit that feeds the supply.
7. Select **ADD COMPONENT**.
   The charger appears under **Chargers & Power Supplies** in the main menu, with its own dashboard.
8. Turn on the switch in the title bar of the charger dashboard, because **Auto connect** is off by default.

Check that **STATUS** on the dashboard shows **Idle**.
**Idle** means Profinity is connected and the channel output is off.
To run a charge, refer to [Start a charge](Start_a_Charge.md).

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Charger communications**, **Charger current / voltage limits**, and **Supply current / voltage limits** groups.

<figure markdown>
![The Siglent Power Supply settings dialog on its Settings tab, with the Component identifier, Charger communications, Charger current / voltage limits, and Supply current / voltage limits groups](../../images/charger-siglent-settings.png)
<figcaption>Siglent Power Supply settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Siglent Power Supply` | The name of the charger, which must be unique in the profile, ignoring capitals. Required. |
| **Charger IP address** | **Charger communications** | IP address | `127.0.0.1` | The IP address of the supply. Required. |
| **Charger port** | **Charger communications** | Whole number | `5025` | The TCP port the supply listens on, from 1 to 65535. Required. |
| **Channel ID** | **Charger communications** | Whole number | `1` | The output channel that charges the pack. Set it to `1` or `2`, because Profinity reads the output state of those two channels. |
| **Comms timeout** | **Charger communications** | Time | `5000` | The milliseconds Profinity waits for the supply to answer a command. Required. |
| **Auto connect** | **Charger communications** | On or off | Off | Connects to the supply when the profile loads. When it is off, turn on the switch in the title bar of the charger dashboard. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Auto reconnect** | **Charger communications** | On or off | On | Keeps trying to connect in the background while Profinity cannot reach the supply. When it is off, Profinity makes one attempt and reports a failure. |
| **Reconnect delay (ms)** | **Charger communications** | Time | `5000` | The milliseconds between connection attempts, from 500 to 600000. Shown when **Auto reconnect** is on. |
| **Charger voltage limit** | **Charger current / voltage limits** | Decimal number | `32` | The maximum voltage, in volts, that the channel can output, from 1 to 1000. Required. |
| **Charger current limit** | **Charger current / voltage limits** | Decimal number | `3.2` | The maximum current, in amps, that the channel can output, from 1 to 1000. Required. |
| **Charger power limit** | **Charger current / voltage limits** | Decimal number | `102` | The maximum power, in watts, that the channel can output, from 1 to 1000000. Refer to [How the limits combine](index.md#how-the-limits-combine). Required. |

The **Supply current / voltage limits** group is the same on every charger, and [Supply limits](index.md#supply-limits) describes it.

## Tags

The component publishes the tags every charger publishes, listed in [Chargers and power supplies](index.md#tags-every-charger-publishes).
It also publishes `Properties/IsConnected`, which is true while Profinity is connected to the supply.

## Dashboard

Profinity reads the output voltage and current of the channel whenever its output is on.
The **Charge Current (Amps)** chart therefore also shows a charge started from the front panel of the supply.
The lamps under **Charger status** show the state of the supply.

| Lamp | What it shows |
|---|---|
| **CHARGER STATUS** | Green while the channel output is on, grey while Profinity is connected and the output is off, and pale while Profinity is disconnected or the supply does not answer. |
| **COMMUNICATIONS** and **AC SUPPLY** | Green while Profinity is connected to the supply, and off while it is disconnected. |
| **TEMPERATURE** | Always pale, because the supply reports no temperature to Profinity. |
| **DC OUTPUT** | Off outside a charge. During a charge, green while the channel delivers the current Profinity asks for, and red when the channel delivers none. |

## Example

Add this item under `components:` in the `profile.yaml` file of the profile.
Refer to [Profile folders](../../Administration/Profile_Folders.md) for where that file sits.

```yaml
- component:
    type: SiglentPowerSupply
    id: SiglentPowerSupply1
    name: Siglent Power Supply
    tagTreeParentPath: /
    chargerIpAddress: SUPPLY_IP_ADDRESS
    chargerPort: 5025
    chargerChannel: 1
    autoConnect: false
    chargerVoltageLimit: 32
    chargerCurrentLimit: 3.2
    chargerPowerLimit: 102
    supplyVoltageLimit: 240
    supplyCurrentLimit: 10
```

Replace `SUPPLY_IP_ADDRESS` with the IP address of the supply, and set `chargerChannel` to the channel connected to the pack.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **STATUS** shows **Error** after you turn on the switch | Profinity cannot reach the supply at **Charger IP address** and **Charger port**. The [Logs](../../Administration/Logs_Config.md) page says it failed to connect to the Siglent charger at that address and port. | Check the address and port against the network settings of the supply, and check that the supply is powered and on the same network as the computer running Profinity. With **Auto reconnect** on, Profinity connects by itself once the supply answers. |
| **STATUS** stays **Idle** while the channel output is on | **Channel ID** names a different channel from the one that is on, or a channel other than `1` or `2`. | Set **Channel ID** to the channel connected to the pack. |
| **DC OUTPUT** is red during a charge | Profinity asks the channel for current and the channel delivers none. | Check the connection between the channel output and the pack, and check the supply for a protection fault. |

For the reasons a charge stops or fails to start, refer to [Start a charge](Start_a_Charge.md).
The BMU that the supply charges is described in [Prohelion BMU](../Battery_Management_Systems/Prohelion_BMU/index.md).
