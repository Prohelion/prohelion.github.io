---
title: Prohelion M48 Gen1 BMU
description: "Add a Prohelion M48 Gen1 BMU to a profile to monitor a 48 V pack, and set its CAN base address and the timeout for its messages."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# Prohelion M48 Gen1 BMU

The **Prohelion M48 Gen1 BMS** component connects Profinity to the Battery Management Unit (BMU) of an M48 Gen1, the first generation of the Prohelion 48 V Battery Management System (BMS).
It sits in the **Battery Management Systems** group, and reads the BMU's CAN messages through a CAN adapter in the same profile, as the diagram shows.
The [M48 Gen1 documentation](../../../../../Battery_Management_Systems/Prohelion_BMS_M48_Gen1/index.md) describes the hardware.

Profinity monitors an M48 Gen1 and has no control of its pack.
A charger dashboard with this BMU selected shows **Battery control limited**, and monitors the charger without controlling the charge.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        BMU["M48 Gen1 BMU"]
    end
    Adapter["CAN adapter"]
    subgraph Profinity["Profinity"]
        Component["M48 Gen1 component"] --> Dashboard["BMU dashboard"]
    end
    BMU --> Adapter --> Component
```
<figcaption>The M48 Gen1 BMU sends CAN messages through a CAN adapter, the M48 Gen1 component in Profinity decodes them into tags, and the BMU dashboard shows them</figcaption>
</figure>

## Quick start

You need the **Modify components** permission, and a [CAN adapter](../../CAN_Bus_Protocols/index.md) in the profile that connects to the BMU's CAN bus.

1. Select **ADD COMPONENT**, then select **Prohelion M48 Gen1 BMS** in the **Battery Management Systems** group.
2. Keep **Base address** at `0x600`, or enter the BMU's base address.
3. Select **ADD COMPONENT** at the bottom of the dialog.
4. Open the BMU's dashboard from the sidebar, and check that **BATTERY VOLTAGE** shows a reading.

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Device settings** group.
To change the settings after you add the BMU, select **Change Settings** on its dashboard.

<figure markdown>
![The M48 Gen1 BMU settings dialog on its Settings tab, with the Component identifier and Device settings groups](../../../images/bmu-m48-gen1-settings.png)
<figcaption>M48 Gen1 BMU settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Prohelion M48 Gen1 BMS` | The name of the BMU, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The folder in the tag tree that holds the BMU's tags, with **Name** added to it. Refer to [Nest a component in the tag tree](../../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Milliseconds valid** | **Device settings** | Whole number | `5000` | How long, in milliseconds, a message from the BMU stays valid, from 1 to 60000. When no message arrives within this time, Profinity treats the connection as lost. |
| **Base address** | **Device settings** | Hexadecimal number | `0x600` | The BMU's base CAN address, as described in [M48 Gen1 CAN Communication](../../../../../Battery_Management_Systems/Prohelion_BMS_M48_Gen1/CAN_Communication.md). Enter it in hexadecimal. The `0x` prefix is optional, so `600` and `0x600` are the same address. |

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| The dashboard shows no readings | No message has arrived from the BMU at **Base address** within **Milliseconds valid**. | Check that the CAN adapter is connected, and that **Base address** matches the BMU's address. |
| The dashboard shows **Receiving Invalid CAN Traffic, check the logs** | A device other than an M48 Gen1 BMU sends on **Base address**, for example because the hardware is an M48 Gen2. The log names the component and the CAN ID. | Check that the hardware is an M48 Gen1, and that no other device uses **Base address**. |
| The dashboard shows **Multiple devices are using this CAN range, check the logs** | Two devices send on the same CAN IDs, such as two BMUs set to one base address. | Give each BMU its own base address, on the hardware and in **Base address**. |

To read the pack data, refer to the [BMU dashboard](BMU_Dashboard.md).
To change the BMU's firmware settings or update its firmware, refer to [Update BMU configuration and firmware](Update_BMU_Configuration_and_Firmware.md).
