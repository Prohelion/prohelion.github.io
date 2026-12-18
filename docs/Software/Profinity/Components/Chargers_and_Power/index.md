---
title: Chargers and power supplies
description: "Choose between the TDK Power Supply, Siglent Power Supply and Elcon Charger components, set the supply limits every charger shares, and start a charge."
type: concept
owner: Documentation
last_reviewed: 2026-12-17
---

# Chargers and power supplies

A charger component lets Profinity control a charger or programmable power supply.
A Prohelion Battery Management Unit (BMU) in the same [Profile](../../Getting_Started/Profiles.md) can then charge the pack through it.
Choose the component that matches your hardware, then follow its page to add and configure it.
For how the BMU balances the cells while it charges, refer to the hardware documentation, such as [D1000 Gen1 Charger Control](../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen1/Operation/Charging.md).
On a D1000 Gen2 the BMU hardware manages charging, as described in the [D1000 Gen2 documentation](../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/index.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Profinity["Profinity"]
        BMU["Prohelion BMU"] --> Component["Charger component"]
    end
    Adapter["CAN adapter"]
    subgraph Hardware["Hardware"]
        Supply["Power supply"]
        Elcon["Elcon charger"]
    end
    Component --> Supply
    Component --> Adapter --> Elcon
```
<figcaption>A Prohelion BMU supplies pack data to the charger component in Profinity, which commands a TDK or Siglent supply over Transmission Control Protocol (TCP) and an Elcon charger through a Controller Area Network (CAN) adapter, and can engage and disengage the pack when **Control pack** is on</figcaption>
</figure>

| Component | Controls | Connection |
|---|---|---|
| [Elcon Charger](Elcon_Charger.md) | Elcon chargers | CAN, through a CAN adapter in the Profile |
| [Siglent Power Supply](Siglent_Power_Supply.md) | Siglent programmable power supplies, such as the SPD3303X-E | TCP over the network |
| [TDK Power Supply](TDK_Power_Supply.md) | TDK programmable power supplies, such as the Genesys family | TCP over the network, directly or through a TCP to serial converter |

<figure markdown>
![The Available Components screen filtered to Chargers & Power Supplies, listing Elcon Charger, Siglent Power Supply and TDK Power Supply.](../../images/add_charger.png)
<figcaption>The three charger components in the Chargers & Power Supplies group</figcaption>
</figure>

## What every charger needs

Every charger component sits in the **Chargers & Power Supplies** group.
It charges through a Prohelion BMU in the same Profile with **Control pack** on, because Profinity engages and disengages the pack for each charge.
**Control pack** is off by default, and [Prohelion BMU](../Battery_Management_Systems/Prohelion_BMU/index.md) describes it.
To use the charging controls, a user needs the **Control charging** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

Each charger asks for the limits of the wall circuit that feeds it.
[Supply limits](#supply-limits) describes those supply limits and how Profinity combines them.
Once added, the charger appears under **Chargers & Power Supplies** in the main menu.
Its dashboard shows its status lamps, a **Charge Current (Amps)** chart, and the controls to run a charge.

## Tags every charger publishes {#tags-every-charger-publishes}

Every charger publishes these tags, which the charger dashboard shows.
The TDK and Siglent supplies also publish `Properties/IsConnected`.

| Tag | Contents |
|---|---|
| `Properties/ChargeController/ActualCurrent` | The current, in amps, that the charger is delivering, as the **Charge Current (Amps)** chart shows |
| `Properties/ChargeController/HardwareStatusColourText`, `TempStatusColourText`, `CommsStatusColourText`, `ACStatusColourText`, and `DCStatusColourText` | The colour of the **CHARGER STATUS**, **TEMPERATURE**, **COMMUNICATIONS**, **AC SUPPLY**, and **DC OUTPUT** lamps, which each charger's page describes |
| `Properties/BatteryMilliVolts` | The voltage, in millivolts, of the battery it charges, shown as **BATTERY VOLTAGE** |
| `Properties/BatteryCurrentMilliAmps` | The current, in milliamps, of the battery it charges, shown as **BATTERY CURRENT** |
| `Properties/SOCPercentage` | The state of charge, in percent, of the battery it charges, shown as **SOC %** |

## Supply limits

Every charger component has a **Supply current / voltage limits** group in its settings dialog.
That group holds the limits of the wall circuit that feeds the charger.
The other settings of each charger, including its own output limits, are on the pages for the [TDK Power Supply](TDK_Power_Supply.md), the [Siglent Power Supply](Siglent_Power_Supply.md), and the [Elcon Charger](Elcon_Charger.md).

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Supply voltage limit** | **Supply current / voltage limits** | Decimal number | `240` | The maximum voltage, in volts, that the wall socket supplies, from 1 to 1000. Required. |
| **Supply current limit** | **Supply current / voltage limits** | Decimal number | `10` | The maximum current, in amps, that the wall socket supplies, from 1 to 1000. Required. |

### How the limits combine {#how-the-limits-combine}

Profinity caps the voltage it asks a charger for at **Charger voltage limit**.
It caps the current at **Charger current limit**, or at **Charger power limit** divided by the charge voltage when that is lower.

When **Charger power limit** is more than **Supply voltage limit** multiplied by **Supply current limit**, Profinity works to 90 percent of that supply power instead.
The 10 percent margin allows for the losses in the charger.
For example, with the supply limits at their defaults of 240 V and 10 A, an Elcon Charger works to 2160 W rather than its default **Charger power limit** of 6600 W.
At 150 V it then charges at no more than 14.4 A.

!!! warning "Set the supply and charge limits before charging"
    The charger and supply limits in the Profile are the maximums Profinity works to.
    A **Supply current limit** higher than the rating of the wall circuit can overload that circuit.
    Profinity knows only what the Battery Management Unit (BMU) reports about the cells.
    Keep the charge current at or below the cell manufacturer's recommended charge current to avoid damaging the battery.

To run a charge, refer to [Start a charge](Start_a_Charge.md).
