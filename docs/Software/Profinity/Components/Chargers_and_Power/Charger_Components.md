---
title: Charger components
description: "Choose between the TDK Power Supply, Siglent Power Supply and Elcon Charger components, and find what every charger needs to charge a battery pack."
type: index
owner: Documentation
last_reviewed: 2026-12-17
---

# Charger components

A charger component lets Profinity control a charger or programmable power supply.
A Prohelion Battery Management Unit (BMU) in the same [Profile](../../Getting_Started/Profiles.md) can then charge the pack through it.
Choose the component that matches your hardware, then follow its page to add and configure it.
For how the BMU balances the cells while it charges, refer to the hardware documentation, such as [D1000 Gen1 Charger Control](../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen1/Operation/Charging.md).
On a D1000 Gen2 the BMU hardware manages charging, as described in the [D1000 Gen2 documentation](../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/index.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Profile["Profile"]
        BMS["Prohelion BMU"] <--> Component["Charger component"]
        Adapter["CAN adapter"]
    end
    Component -- "TCP" --> Supply["TDK or Siglent supply"]
    Component -- "CAN" --> Adapter --> Elcon["Elcon charger"]
```
<figcaption>A Prohelion BMU in the Profile supplies the pack data to the charger component, which can also engage and disengage the pack when **Control pack** is on, and the charger component controls the charger, over TCP for a TDK or Siglent supply and over CAN through a CAN adapter for an Elcon charger</figcaption>
</figure>

| Component | Controls | Connection |
|---|---|---|
| [Elcon Charger](Elcon_Charger.md) | Elcon chargers | Controller Area Network (CAN), through a CAN adapter in the Profile |
| [Siglent Power Supply](Siglent_Power_Supply.md) | Siglent programmable power supplies, such as the SPD3303X-E | Transmission Control Protocol (TCP) over the network |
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
[Supply limits](Supply_Limits.md) describes those supply limits and how Profinity combines them.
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

To run a charge, refer to [Start a charge](Start_a_Charge.md).
