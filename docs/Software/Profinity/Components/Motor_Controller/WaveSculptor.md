---
title: WaveSculptor motor controller
description: "Add a Prohelion WaveSculptor22 or WaveSculptor200 motor controller to a profile, read its dashboard, and configure it or flash its firmware."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# WaveSculptor motor controller

The WaveSculptor dashboard monitors a Prohelion WaveSculptor22 or WaveSculptor200 motor controller.
It appears as a tab in the sidebar once you add the controller to the [Profile](../../Getting_Started/Profiles.md).
The dashboard decodes the controller with the message and signal names of the CAN database (DBC) file.
The [WaveSculptor22 DBC file](../../../../Motor_Controllers/WaveSculptor22/User_Manual/DBC.md) page describes that file.

The WaveSculptor communicates only over CAN and takes its low-voltage supply from the CAN cable.
The dashboard therefore needs a [CAN adapter](../CAN_Bus_Protocols/index.md) connected to a powered CAN bus before it shows any data.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Device["WaveSculptor"]
    end
    Adapter["CAN adapter"]
    subgraph Profinity["Profinity"]
        Component["WaveSculptor component"] --> Dashboard["WaveSculptor dashboard"]
    end
    Device --> Adapter --> Component
```
<figcaption>The WaveSculptor sends CAN messages through a CAN adapter, the WaveSculptor component in Profinity decodes them into tags, and the WaveSculptor dashboard shows those tags</figcaption>
</figure>

The WaveSculptor22 component monitors both the WaveSculptor22 and the WaveSculptor200.
The two controllers send the same CAN messages with the same signals.
The WaveSculptor200 [DBC file](../../../../Motor_Controllers/WaveSculptor200/User_Manual/DBC.md) matches the one the component uses.
Add the WaveSculptor22 component, whichever controller you have.

## Quick start

You need a CAN adapter connected to a powered CAN bus. The WaveSculptor takes its low-voltage supply from the CAN cable, and the dashboard shows no data without the adapter.

1. Add the **WaveSculptor22** component from the **Motor Controllers** group of the **AVAILABLE COMPONENTS** list, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).
2. Check **Name**. The default is `WaveSculptor22`, and it must be unique in the profile.
3. Set **Base address** to the address programmed into the controller.
   You set that address in wsConfig, as described in [Configure the WaveSculptor](#configure-the-wavesculptor). The default is `0x400`.
4. Select **ADD COMPONENT** at the bottom of the dialog.
5. Open the tab for the component in the sidebar, and check that **BUS VOLTAGE** and **BUS CURRENT** show values.

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Device settings** group.
To change the settings after you add the WaveSculptor, select **Change Settings** from the menu of the WaveSculptor dashboard.

<figure markdown>
![The WaveSculptor22 settings dialog on its Settings tab, with the Component identifier group and the Device settings group holding Milliseconds valid and Base address](../../images/wavesculptor22-settings.png)
<figcaption>WaveSculptor22 settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `WaveSculptor22` | The name of the component, which must be unique in the profile, ignoring capitals. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Milliseconds valid** | **Device settings** | Time | `5000` | How long, in milliseconds, CAN traffic from the controller stays valid, from -1 to 60000. -1 means the traffic never expires, and 0 means no traffic is ever valid. Required. |
| **Base address** | **Device settings** | Hexadecimal number | `0x400` | The CAN base address of the WaveSculptor, entered in hexadecimal. It must match the address programmed into the controller. The component uses the addresses from **Base address** to **Base address** plus `0x17`. |

If Profinity receives no traffic from the device within the **Milliseconds valid** time, it treats the connection as lost.
Every WaveSculptor on the same CAN bus requires a different base address, as described in [CAN Bus and Low Voltage](../../../../Motor_Controllers/WaveSculptor22/User_Manual/CAN_Bus_And_Low_Voltage.md).

## Tags

The component publishes each signal of its DBC file as a `DBC/<Message>/<Signal>` tag.
It also publishes the `Properties/BusPower` tag, which is the bus voltage multiplied by the bus current.

## Dashboard

<figure markdown>
![Prohelion WaveSculptor dashboard showing the summary row, graphs, limit and error panels](../../images/wavesculptor.png)
<figcaption>Prohelion WaveSculptor</figcaption>
</figure>

### WaveSculptor data

The top row of the dashboard summarises these values:

- Bus voltage, bus current and bus power.
- Digital signal processor (DSP), motor and heatsink temperatures.
- Motor speed in **RPM**.
- Vehicle speed in **MPS** (metres per second).

A negative bus current or bus power indicates power flowing out of the WaveSculptor, for example during regenerative braking.
Profinity calculates **BUS POWER** as the product of bus voltage and bus current.
**MOTOR TEMP** reads correctly only when a motor temperature sensor is connected and configured, and **MPS** depends on the tyre diameter entered in the WaveSculptor configuration.

The dashboard also shows time-series graphs of bus power and velocity, a **CONTROLLER LIMITS** panel (amber) and a **CONTROLLER ERRORS** panel (red).
Each indicator lights when its bit in the Status message is set.
**MOTOR CURRENT** lighting means the motor current setpoint is being regulated, and **VELOCITY** lighting means the motor has reached the velocity setpoint.

| Limit indicator | Meaning |
|---|---|
| **OUTPUT VOLTAGE PWM** | The bus voltage is too low to produce more current and more torque. |
| **MOTOR CURRENT** | The motor current setpoint is being regulated. |
| **VELOCITY** | The motor has reached the velocity setpoint. |
| **BUS CURRENT** | The bus current setpoint is limiting any further increase in motor torque. |
| **BUS VOLTAGE UPPER** | The maximum bus voltage setpoint is limiting regenerative torque. |
| **BUS VOLTAGE LOWER** | The minimum bus voltage setpoint is limiting drive torque. |
| **IPM OR MOTOR TEMP** | A temperature limit is reducing the motor torque. IPM is the intelligent power module. |

| Error indicator | Meaning |
|---|---|
| **HARDWARE OVER CURRENT** | The hardware over current comparator tripped, even if only for an instant. |
| **SOFTWARE OVER CURRENT** | The measured current exceeded the limit in the calibration configuration. |
| **DC BUS OVER VOLTAGE** | The bus voltage exceeded the over voltage limit in the calibration configuration. |
| **WATCHDOG RESET** | The watchdog reset the controller. This is a warning rather than a fault and stays set until the next power cycle. |
| **CONFIG READ** | The controller could not read its stored configuration at start-up, so default values are in use. |
| **15v UNDER VOLTAGE** | The internal 15 V rail has dropped too low. |
| **DESATURATION FAULT** | Refer to the WaveSculptor documentation for what this indicator means. |
| **MOTOR OVERSPEED** | The motor speed exceeded the configured maximum by 15%. |

The [Observation](../../../../Motor_Controllers/Config_Software/Observation.md) page of the configuration software manual describes each limit and error in more detail.
The **MORE DETAILS** banner reveals the internal controller state, which is useful for debugging and not needed for general use.
The state includes these values:

- Low-voltage rails.
- Phase currents.
- Direct-quadrature (D-Q) reference frame vectors.
- Slip speed.
- Odometer and serial number.
- CAN error counts.

The default dashboard does not display some signals, such as the motor hall sequence error.
Bind these signals to a lamp in a [custom dashboard](../../Customising_Profinity/Dashboards/Motor_Controller_Dashboard_Example.md).

## Configure and update the WaveSculptor

Configure the WaveSculptor with wsConfig, then flash its firmware, from the **Firmware Utilities** tab in the component settings.

### Before you begin

You need a Windows desktop instance of Profinity and a CAN to Ethernet bridge, or a Virtual CAN Bus Adapter, on the CAN bus of the WaveSculptor.

!!! warning "WaveSculptor configuration tools run on Windows only"
    The WaveSculptor configuration and firmware tools (**Setup and Config**, wsConfig and **Update Firmware**) are available only on Windows, and only to the user of the Profinity desktop application.
    A Docker, Linux, or macOS installation has no **Setup and Config** button, so connect the WaveSculptor to a Windows desktop instance for the update.

!!! warning "A CAN to Ethernet bridge is required"
    The configuration tools need a Prohelion or Tritium [CAN to Ethernet Bridge](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/index.md) on the same CAN bus as the WaveSculptor and the same local network as the PC.
    Where no bridge is available, pair the [Prohelion Virtual CAN Bus Adapter](../CAN_Bus_Protocols/Virtual_CAN_Adapter.md) with another CAN adapter to create a virtual bridge.
    A physical bridge accepts only one TCP connection at a time, as covered under [Multiple TCP clients on one bridge](../../../../Solar_Car_Racing/CAN_Ethernet_Bridge/Common_Problems_And_Solutions.md).

The factory default CAN bus data rate for all Prohelion devices is 500 kbit/s.

### Configure the WaveSculptor

1. Open the settings of the WaveSculptor component and select the **Firmware Utilities** tab.
2. Select **Setup and Config**.
   Profinity runs three steps in order, and stops if one fails: **Check Suitable Available Network** checks that a suitable network is available, **Set Active** sets the WaveSculptor as the active device over a TCP connection, and **Run WaveSculptor Config** launches the Tritium wsConfig program.
3. In wsConfig, use the **File** menu to save the current configuration of the WaveSculptor to the PC, as described in [Configuration](../../../../Motor_Controllers/Config_Software/Configuration.md).
   The configuration stays on the WaveSculptor, and Profinity keeps no copy, so this file is the way back.
4. In wsConfig, set the CAN bus data rate, and set the base address to the same value as **Base address** in the component settings.
5. Set the baud rate of the CAN adapter in the Profile to the same data rate as the WaveSculptor, using its baud rate control, such as **PCAN BaudRate** or **Candapter BaudRate**.

<figure markdown>
![Firmware Utilities tab with the Setup and Config button for configuring a WaveSculptor](../../images/configure_wavesculptor.png)
<figcaption>Configure a WaveSculptor</figcaption>
</figure>

The configuration worked when all three steps complete and wsConfig opens.

The [configuration software documentation](../../../../Motor_Controllers/Config_Software/index.md) covers the PhasorSense, ParamExtract, and ImExtract tools.
It also covers the procedure for [setting up a motor](../../../../Motor_Controllers/Config_Software/Set_Up_a_Motor.md).

### Flash the WaveSculptor firmware

Flash the firmware once you have updated the configuration.
It needs the same Windows desktop instance and the same CAN to Ethernet bridge or Virtual CAN Adapter as the configuration tool.
A flash replaces the firmware on the WaveSculptor and cannot be undone from Profinity.
The configuration stays on the WaveSculptor through a flash, and Profinity keeps no copy. Saving it to the PC first, as in step 3 of the configuration procedure, gives you a copy to restore.

1. Select the **Firmware Utilities** tab in the settings.
2. Select **Update Firmware**.
   Profinity sets the WaveSculptor active over UDP rather than TCP, so the update does not use the bridge's single TCP connection.
3. Complete the update in the firmware loader that Profinity starts, because Profinity does not report the result of the flash itself.
   When the loader finishes, check that the [WaveSculptor dashboard](#dashboard) shows data.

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
| wsConfig does not open. | The sequence stopped before the third step. | See the [Profinity log](../../Administration/Logs_Config.md), which records that the operation did not run successfully. |
| The sequence stops at **Check Suitable Available Network**. | No suitable network is available. | Check that the bridge and the PC are on the same local network. |
| The sequence stops at **Set Active**. | The profile has no Tritium or Prohelion CAN bridge, or Virtual CAN Bus Adapter, that Profinity can reach over TCP. A Virtual CAN Bus Adapter also needs another CAN adapter in the profile. | Add the missing adapter to the profile, and check that it is reachable from this computer. |

