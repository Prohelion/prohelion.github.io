---
title: Elcon Charger
description: "Control an Elcon charger over a CAN bus to charge a battery pack with a Prohelion BMU, with its command and status CAN IDs, timeout, and output limits."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# Elcon Charger

The **Elcon Charger** component lets Profinity control an Elcon charger over a Controller Area Network (CAN) bus.
A Prohelion Battery Management Unit (BMU) in the same Profile then charges the pack through it.
It sits in the **Chargers & Power Supplies** group.
To compare it with the other chargers, refer to [Chargers and power supplies](index.md).

The charger sends status messages on the bus.
During a charge, Profinity answers each one with a command that holds the voltage and current to charge at.
Both travel through a [CAN bus adapter](../CAN_Bus_Protocols/index.md) in the Profile.
The component therefore has no connection step of its own, and starts listening as soon as you add it.

<figure markdown>
```mermaid
flowchart LR
    subgraph Profinity["Profinity"]
        BMU["Prohelion BMU"] --> Component["Elcon Charger"]
    end
    Adapter["CAN adapter"]
    subgraph Hardware["Hardware"]
        Charger["Elcon charger"]
    end
    Component --> Adapter --> Charger
```
<figcaption>The Prohelion BMU supplies pack data to the Elcon Charger in Profinity, which sends charge commands to the charger and reads its status through a CAN adapter</figcaption>
</figure>

## Quick start

You need a CAN adapter in the Profile, connected to the bus the charger is on, and a Prohelion BMU in the Profile with **Control pack** on.
To use the charging controls you also need the **Control charging** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

1. Select **ADD COMPONENT**, then select **Elcon Charger** in the **Chargers & Power Supplies** group.
2. Keep **Elcon command CAN bus ID** and **Elcon status CAN bus ID** at their defaults, unless the charger uses other CAN IDs.
3. Set **Charger voltage limit**, **Charger current limit**, and **Charger power limit** to the maximum output of the charger.
4. Set **Supply voltage limit** and **Supply current limit** to the rating of the wall circuit that feeds the charger.
5. Select **ADD COMPONENT**.
   The charger appears under **Chargers & Power Supplies** in the main menu, with its own dashboard.

With the charger powered, check that **STATUS** on the dashboard shows **Idle**.
**Idle** means Profinity receives the charger's status messages and the charger is ready to charge.
To run a charge, refer to [Start a charge](Start_a_Charge.md).

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Charger communications**, **Charger current / voltage limits**, and **Supply current / voltage limits** groups.

<figure markdown>
![The Elcon Charger settings dialog on its Settings tab, with the Component identifier, Charger communications, Charger current / voltage limits, and Supply current / voltage limits groups](../../images/charger-elcon-settings.png)
<figcaption>Elcon Charger settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Elcon Charger` | The name of the charger, which must be unique in the profile, ignoring capitals. Required. |
| **Elcon command CAN bus ID** | **Charger communications** | Hexadecimal number | `0x1806E5F4` | The CAN ID that Profinity sends commands to the charger on. Enter it in hexadecimal, with or without the `0x` prefix. Required. |
| **Elcon status CAN bus ID** | **Charger communications** | Hexadecimal number | `0x18FF50E5` | The CAN ID that the charger sends its status messages on. Required. |
| **Milliseconds valid** | **Charger communications** | Time | `5000` | The milliseconds a status message from the charger stays valid, from 1 to 60000. When no new one arrives in that time, Profinity treats the charger as unavailable. Required. |
| **Charger voltage limit** | **Charger current / voltage limits** | Decimal number | `198` | The maximum voltage, in volts, that the charger can output, from 1 to 1000. Required. |
| **Charger current limit** | **Charger current / voltage limits** | Decimal number | `46` | The maximum current, in amps, that the charger can output, from 1 to 1000. Required. |
| **Charger power limit** | **Charger current / voltage limits** | Decimal number | `6600` | The maximum power, in watts, that the charger can output, from 1 to 1000000. Refer to [How the limits combine](index.md#how-the-limits-combine). Required. |

The **Supply current / voltage limits** group is the same on every charger, and [Supply limits](index.md#supply-limits) describes it.

## Tags

The component publishes the tags every charger publishes, listed in [Chargers and power supplies](index.md#tags-every-charger-publishes).

## Dashboard

Outside a charge, Profinity commands the charger to 0 V and 0 A whenever its status message reports an output.
The charger therefore delivers power only while Profinity runs a charge.
Before it starts a charge, Profinity checks that no other device on the bus sends commands to the charger, and it refuses to command the charger while one does.

The lamps under **Charger status** show the fault flags in the status message of the charger.
Every lamp is pale while Profinity receives no status messages.

| Lamp | What it shows |
|---|---|
| **CHARGER STATUS** | Red when the charger reports a hardware failure, and green otherwise. |
| **TEMPERATURE** | Red when the charger reports that it is too hot, and green otherwise. |
| **COMMUNICATIONS** | Red during a charge when the charger reports that it has stopped receiving commands, and green otherwise. The charger raises that flag whenever it has had no recent command, which is normal outside a charge. |
| **AC SUPPLY** | Red when the charger reports a fault on its AC input, and green otherwise. |
| **DC OUTPUT** | Red when the charger reports no DC voltage at its output, and green otherwise. |

## Example

Add this item under `components:` in the `profile.yaml` file of the profile.
Refer to [Profile folders](../../Administration/Profile_Folders.md) for where that file sits.

```yaml
- component:
    type: ElconCharger
    id: ElconCharger1
    name: Elcon Charger
    tagTreeParentPath: /
    elconCommandAddress: 403105268
    elconStatusAddress: 419385573
    milliValid: 5000
    chargerVoltageLimit: 198
    chargerCurrentLimit: 46
    chargerPowerLimit: 6600
    supplyVoltageLimit: 240
    supplyCurrentLimit: 10
```

The file holds the CAN IDs as decimal numbers: `403105268` is `0x1806E5F4` and `419385573` is `0x18FF50E5`.
Set the limits to match the charger and the wall circuit.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **STATUS** shows **N/A** | No status message from the charger has arrived within **Milliseconds valid**. The charger is off, the CAN adapter is disconnected or on another bus, or **Elcon status CAN bus ID** differs from the CAN ID the charger sends on. | Check that the charger has AC power and that the CAN adapter is connected to the charger's bus, then check **Elcon status CAN bus ID** against the charger. |
| **STATUS** shows **Error**, and the [Logs](../../Administration/Logs_Config.md) page says another device on the CAN network is already sending commands to this charger | Another device on the bus sends commands on **Elcon command CAN bus ID**. | Stop the other device from commanding the charger. Profinity clears the error once those commands stop. |
| **COMMUNICATIONS** turns red during a charge | The charger has stopped receiving the commands Profinity sends. | Check that the CAN adapter can send on the bus, and check **Elcon command CAN bus ID** against the charger. |

For the reasons a charge stops or fails to start, refer to [Start a charge](Start_a_Charge.md).
The BMU that the charger charges is described in [Prohelion BMU](../Battery_Management_Systems/Prohelion_BMU/index.md).
