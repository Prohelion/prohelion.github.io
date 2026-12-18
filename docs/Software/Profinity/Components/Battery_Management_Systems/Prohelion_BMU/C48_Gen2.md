---
title: Prohelion C48 Gen2 BMU
description: "Add a Prohelion C48 Gen2 BMU to a profile to monitor a 48 V 16S pack, set its CAN base address, and enter its firmware configuration key."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# Prohelion C48 Gen2 BMU

The **Prohelion C48 Gen2 BMS** component connects Profinity to the Battery Management Unit (BMU) of a C48 Gen2, the Prohelion 48 V 100 A 16S Battery Management System (BMS).
It sits in the **Battery Management Systems** group, and reads the BMU's CAN messages through a CAN adapter in the same profile, as the diagram shows.

Profinity monitors a C48 Gen2 and has no control of its pack.
A charger dashboard with this BMU selected shows **Battery control limited**, and monitors the charger without controlling the charge.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        BMU["C48 Gen2 BMU"]
    end
    Adapter["CAN adapter"]
    subgraph Profinity["Profinity"]
        Component["C48 Gen2 component"] --> Dashboard["BMU dashboard"]
    end
    BMU --> Adapter --> Component
```
<figcaption>The C48 Gen2 BMU sends CAN messages through a CAN adapter, the C48 Gen2 component in Profinity decodes them into tags, and the BMU dashboard shows them</figcaption>
</figure>

## Quick start

You need the **Modify components** permission, and a [CAN adapter](../../CAN_Bus_Protocols/index.md) in the profile that connects to the BMU's CAN bus.

1. Select **ADD COMPONENT**, then select **Prohelion C48 Gen2 BMS** in the **Battery Management Systems** group.
2. Keep **Base address** at `0x600`, or enter the BMU's base address.
3. Select **ADD COMPONENT** at the bottom of the dialog.
4. Open the BMU's dashboard from the sidebar, and check that **BATTERY VOLTAGE** shows a reading.

## Settings

When you add the BMU, the **Add component** dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Device settings** group.
**Firmware configuration key** appears only after you add the BMU and select **Change Settings** from its menu, so it is not in the **Add component** dialog that the screenshot shows.

<figure markdown>
![The C48 Gen2 BMU settings dialog on its Settings tab, with the Component identifier and Device settings groups](../../../images/bmu-c48-gen2-settings.png)
<figcaption>C48 Gen2 BMU settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `Prohelion C48 Gen2 BMS` | The name of the BMU, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The folder in the tag tree that holds the BMU's tags, with **Name** added to it. Refer to [Nest a component in the tag tree](../../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Firmware configuration key** | **Prohelion BMU settings** | Hexadecimal number, `0` to `FFFF` | No active session | Unlocks the Admin firmware parameters for your sign-in session. Profinity never saves it to the profile. Select **Enter** to type the key, as described in [Unlock the Admin firmware parameters](Update_BMU_Configuration_and_Firmware.md#unlock-administration-firmware-parameters). |
| **Milliseconds valid** | **Device settings** | Whole number | `5000` | How long, in milliseconds, a message from the BMU stays valid, from 1 to 60000. When no message arrives within this time, Profinity treats the connection as lost. |
| **Base address** | **Device settings** | Hexadecimal number | `0x600` | The BMU's base CAN address. Enter it in hexadecimal. The `0x` prefix is optional, so `600` and `0x600` are the same address. |

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| The dashboard shows no readings | No message has arrived from the BMU at **Base address** within **Milliseconds valid**. | Check that the CAN adapter is connected, and that **Base address** matches the BMU's address. |
| The dashboard shows **Receiving Invalid CAN Traffic, check the logs** | A device other than a C48 Gen2 BMU sends on **Base address**, for example because the hardware is a different model. The log names the component and the CAN ID. | Check that the hardware is a C48 Gen2, and that no other device uses **Base address**. |
| The dashboard shows **Multiple devices are using this CAN range, check the logs** | Two devices send on the same CAN IDs, such as two BMUs set to one base address. | Give each BMU its own base address, on the hardware and in **Base address**. |

To read the pack data, refer to the [BMU dashboard](BMU_Dashboard.md).
To change the BMU's firmware settings or update its firmware, refer to [Update BMU configuration and firmware](Update_BMU_Configuration_and_Firmware.md).
