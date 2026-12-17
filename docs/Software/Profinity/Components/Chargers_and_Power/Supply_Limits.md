---
title: Supply limits
description: "Look up the supply voltage and current limits that every charger component shares, and how Profinity combines them with the charger's own limits."
type: reference
owner: Documentation
last_reviewed: 2026-12-17
---

# Supply limits

Every [charger component](Charger_Components.md) has a **Supply current / voltage limits** group in its settings dialog.
That group holds the limits of the wall circuit that feeds the charger.
The other settings of each charger, including its own output limits, are on the pages for the [TDK Power Supply](TDK_Power_Supply.md), the [Siglent Power Supply](Siglent_Power_Supply.md), and the [Elcon Charger](Elcon_Charger.md).

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Supply voltage limit** | **Supply current / voltage limits** | Decimal number | `240` | The maximum voltage, in volts, that the wall socket supplies, from 1 to 1000. Required. |
| **Supply current limit** | **Supply current / voltage limits** | Decimal number | `10` | The maximum current, in amps, that the wall socket supplies, from 1 to 1000. Required. |

## How the limits combine {#how-the-limits-combine}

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
