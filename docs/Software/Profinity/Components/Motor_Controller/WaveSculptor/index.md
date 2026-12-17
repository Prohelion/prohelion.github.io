---
title: WaveSculptor motor controller
description: "Add a Prohelion WaveSculptor22 or WaveSculptor200 motor controller to a profile and set its name, timeout, and CAN base address."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# WaveSculptor motor controller

The WaveSculptor dashboard monitors a Prohelion WaveSculptor22 or WaveSculptor200 motor controller.
It appears as a tab in the sidebar once you add the controller to the [Profile](../../../Getting_Started/Profiles.md).
The dashboard decodes the controller with the message and signal names of the CAN database (DBC) file.
The [WaveSculptor22 DBC file](../../../../../Motor_Controllers/WaveSculptor22/User_Manual/DBC.md) page describes that file.

The WaveSculptor communicates only over CAN and takes its low-voltage supply from the CAN cable.
The dashboard therefore needs a [CAN adapter](../../CAN_Bus_Protocols/CAN_Bus_Adapters/index.md) connected to a powered CAN bus before it shows any data.

<figure markdown>
```mermaid
flowchart LR
    WaveSculptor --> Adapter["CAN adapter"] --> Component["WaveSculptor component"] --> Dashboard["WaveSculptor dashboard"]
```
<figcaption>The WaveSculptor sends CAN messages through a CAN adapter, the WaveSculptor component in the Profile decodes them into tags, and the WaveSculptor dashboard shows those tags</figcaption>
</figure>

The WaveSculptor22 component monitors both the WaveSculptor22 and the WaveSculptor200.
The two controllers send the same CAN messages with the same signals.
The WaveSculptor200 [DBC file](../../../../../Motor_Controllers/WaveSculptor200/User_Manual/DBC.md) matches the one the component uses.
Add the WaveSculptor22 component, whichever controller you have.

## Quick start

You need a CAN adapter connected to a powered CAN bus. The WaveSculptor takes its low-voltage supply from the CAN cable, and the dashboard shows no data without the adapter.

1. Add the **WaveSculptor22** component from the **Motor Controllers** group of the **AVAILABLE COMPONENTS** list, as described in [How to add a component to your profile](../../../How_To_Guides/Add_Component_to_Profile.md).
2. Check **Name**. The default is `WaveSculptor22`, and it must be unique in the profile.
3. Set **Base address** to the address programmed into the controller.
   You set that address in wsConfig, as described in [Configure the WaveSculptor](Update_WaveSculptor_Configuration_and_Firmware.md#configure-the-wavesculptor). The default is `0x400`.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Open the tab for the component in the sidebar, and check that **BUS VOLTAGE** and **BUS CURRENT** show values.

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Device settings** group.
To change the settings after you add the WaveSculptor, select **Change Settings** from the menu of the WaveSculptor dashboard.

<figure markdown>
![The WaveSculptor22 settings dialog on its Settings tab, with the Component identifier group and the Device settings group holding Milliseconds valid and Base address](../../../images/wavesculptor22-settings.png)
<figcaption>WaveSculptor22 settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `WaveSculptor22` | The name of the component, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Milliseconds valid** | **Device settings** | Time | `5000` | How long, in milliseconds, CAN traffic from the controller stays valid, from -1 to 60000. -1 means the traffic never expires, and 0 means no traffic is ever valid. Required. |
| **Base address** | **Device settings** | Hexadecimal number | `0x400` | The CAN base address of the WaveSculptor, entered in hexadecimal. It must match the address programmed into the controller. The component uses the addresses from **Base address** to **Base address** plus `0x17`. |

If Profinity receives no traffic from the device within the **Milliseconds valid** time, it treats the connection as lost.
Every WaveSculptor on the same CAN bus requires a different base address, as described in [CAN Bus and Low Voltage](../../../../../Motor_Controllers/WaveSculptor22/User_Manual/CAN_Bus_And_Low_Voltage.md).

## Tags

The component publishes each signal of its DBC file as a `DBC/<Message>/<Signal>` tag.
It also publishes the `Properties/BusPower` tag, which is the bus voltage multiplied by the bus current.

## Example

This example is for illustration.
It adds a WaveSculptor with the CAN base address `0x60` (96 in decimal).
Add it under `components:` in the `profile.yaml` file of the profile.

```yaml
- component:
    type: ProhelionWaveSculptor22
    id: ProhelionWaveSculptor221
    name: Prohelion WaveSculptor 22 - Left
    tagTreeParentPath: /
    milliValid: 5000
    baseAddress: 96
```

Use a different `id` and **Base address** for each WaveSculptor on the same CAN bus.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| The dashboard shows no data. | Profinity receives no CAN traffic from the controller within **Milliseconds valid**, so the connection is treated as lost. | Check that the CAN adapter status reads **Connected**, that the **Base address** matches the address programmed into the controller, and that the baud rate of the CAN adapter in the Profile (for example **PCAN BaudRate**) matches the CAN bus data rate set in wsConfig (500 kbit/s is the factory default). |
| "There is already a component in this profile operating in this CAN Address range, change your CAN base address to avoid a conflict" | The address range of this WaveSculptor, from its **Base address** to **Base address** plus `0x17`, overlaps a component already in the profile. | Change the **Base address** of this WaveSculptor, and the address programmed into the controller, so that the ranges do not overlap, then select **ADD COMPONENT** again. |

The [WaveSculptor dashboard](WaveSculptor_Dashboard.md) page describes the data, limit indicators and error indicators.
To configure the controller or flash its firmware, refer to [Update WaveSculptor configuration and firmware](Update_WaveSculptor_Configuration_and_Firmware.md).
