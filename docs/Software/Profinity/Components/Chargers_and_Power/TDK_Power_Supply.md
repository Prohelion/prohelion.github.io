---
title: TDK Power Supply
description: "Connect Profinity to a TDK programmable power supply over the network to charge a battery pack, with its address, port, Charger ID, and output limits."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# TDK Power Supply

The **TDK Power Supply** component lets Profinity control a TDK programmable power supply, such as one from the Genesys family.
A Prohelion Battery Management Unit (BMU) in the same Profile then charges the pack through it.
It sits in the **Chargers & Power Supplies** group.
Profinity sends the supply Standard Commands for Programmable Instruments (SCPI) commands over a Transmission Control Protocol (TCP) connection.
A supply with only a serial port needs a TCP to serial converter between it and the network.
To compare it with the other chargers, refer to [Chargers and power supplies](index.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Profinity["Profinity"]
        BMU["Prohelion BMU"] --> Component["TDK Power Supply"]
    end
    subgraph Hardware["Hardware"]
        Supply["TDK supply"]
    end
    Component --> Supply
```
<figcaption>The Prohelion BMU supplies pack data to the TDK Power Supply component in Profinity, which sends charge commands to the supply over TCP</figcaption>
</figure>

## Quick start

You need a Prohelion BMU in the Profile with **Control pack** on, the IP address and TCP port of the supply or its converter, and the address set on the supply.
To use the charging controls you also need the **Control charging** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

1. Select **ADD COMPONENT**, then select **TDK Power Supply** in the **Chargers & Power Supplies** group.
2. Set **Charger IP address** to the IP address of the supply.
3. Set **Charger port** to the port the supply listens on.
4. Set **Charger ID** to the address set on the supply.
5. Set **Charger voltage limit**, **Charger current limit**, and **Charger power limit** to the maximum output of the supply.
6. Set **Supply voltage limit** and **Supply current limit** to the rating of the wall circuit that feeds the supply.
7. Select **ADD COMPONENT**.
   The charger appears under **Chargers & Power Supplies** in the main menu, with its own dashboard.
8. Turn on the switch in the title bar of the charger dashboard, because **Auto connect** is off by default.

Check that **STATUS** on the dashboard shows **Idle**.
**Idle** means Profinity is connected and the supply output is off.
To run a charge, refer to [Start a charge](Start_a_Charge.md).

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Charger communications**, **Charger current / voltage limits**, and **Supply current / voltage limits** groups.

<figure markdown>
![The TDK Power Supply settings dialog on its Settings tab, with the Component identifier, Charger communications, Charger current / voltage limits, and Supply current / voltage limits groups](../../images/tdk-power-supply-settings.png)
<figcaption>TDK Power Supply settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `TDK Power Supply` | The name of the charger, which must be unique in the profile, ignoring capitals. Required. |
| **Charger IP address** | **Charger communications** | IP address | `127.0.0.1` | The IP address of the supply, or of the TCP to serial converter in front of it. Required. |
| **Charger port** | **Charger communications** | Whole number | `5025` | The TCP port the supply listens on, from 1 to 65535. Required. |
| **Charger ID** | **Charger communications** | Whole number | `0` | The address set on the supply. Profinity selects the supply by this address when it connects. Required. |
| **Comms timeout** | **Charger communications** | Time | `5000` | The milliseconds Profinity waits for the supply to answer a command. Required. |
| **Auto connect** | **Charger communications** | On or off | Off | Connects to the supply when the profile loads. When it is off, turn on the switch in the title bar of the charger dashboard. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Auto reconnect** | **Charger communications** | On or off | On | Keeps trying to connect in the background while Profinity cannot reach the supply. When it is off, Profinity makes one attempt and reports a failure. |
| **Reconnect delay (ms)** | **Charger communications** | Time | `5000` | The milliseconds between connection attempts, from 500 to 600000. Shown when **Auto reconnect** is on. |
| **Charger voltage limit** | **Charger current / voltage limits** | Decimal number | `300` | The maximum voltage, in volts, that the supply can output, from 1 to 1000. Required. |
| **Charger current limit** | **Charger current / voltage limits** | Decimal number | `10` | The maximum current, in amps, that the supply can output, from 1 to 1000. Required. |
| **Charger power limit** | **Charger current / voltage limits** | Decimal number | `3000` | The maximum power, in watts, that the supply can output, from 1 to 1000000. Refer to [How the limits combine](index.md#how-the-limits-combine). Required. |

The **Supply current / voltage limits** group is the same on every charger, and [Supply limits](index.md#supply-limits) describes it.

## Tags

The component publishes the tags every charger publishes, listed in [Chargers and power supplies](index.md#tags-every-charger-publishes).
It also publishes `Properties/IsConnected`, which is true while Profinity is connected to the supply.

## Dashboard

The lamps under **Charger status** on the dashboard show the state of the supply.

| Lamp | What it shows |
|---|---|
| **CHARGER STATUS**, **COMMUNICATIONS**, and **AC SUPPLY** | Green while the supply output is on, grey while Profinity is connected and the output is off, and pale while Profinity is disconnected or the supply does not answer. |
| **TEMPERATURE** | Always pale, because the supply reports no temperature to Profinity. |
| **DC OUTPUT** | Green while the supply delivers the current Profinity asks for, red when Profinity asks for current and the supply delivers none, and pale while Profinity asks for no current. |

## Example

Add this item under `components:` in the `profile.yaml` file of the profile.
Refer to [Profile folders](../../Administration/Profile_Folders.md) for where that file sits.

```yaml
- component:
    type: TDKPowerSupply
    id: TDKPowerSupply1
    name: TDK Power Supply
    tagTreeParentPath: /
    chargerIpAddress: SUPPLY_IP_ADDRESS
    chargerPort: 5025
    chargerId: CHARGER_ID
    autoConnect: false
    chargerVoltageLimit: 300
    chargerCurrentLimit: 10
    chargerPowerLimit: 3000
    supplyVoltageLimit: 240
    supplyCurrentLimit: 10
```

Replace `SUPPLY_IP_ADDRESS` with the IP address of the supply and `CHARGER_ID` with the address it is set to, and set the limits to match the supply and the wall circuit.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **STATUS** shows **Error** after you turn on the switch | Profinity cannot reach the supply at **Charger IP address** and **Charger port**, or the supply does not answer at **Charger ID**. The [Logs](../../Administration/Logs_Config.md) page names the charger and says it could not connect. | Check the address, port, and address setting against the supply, and check that the supply is on the same network as the computer running Profinity. With **Auto reconnect** on, Profinity connects by itself once the supply answers. |
| **STATUS** shows **N/A** while the switch is on | The supply has stopped answering commands. | Check that the supply is powered and still on the network, then turn the switch off and on again. |
| **DC OUTPUT** is red during a charge | Profinity asks the supply for current and the supply delivers none. | Check the connection between the supply output and the pack, and check the supply for a protection fault. |

For the reasons a charge stops or fails to start, refer to [Start a charge](Start_a_Charge.md).
The BMU that the supply charges is described in [Prohelion BMU](../Battery_Management_Systems/Prohelion_BMU/index.md).
