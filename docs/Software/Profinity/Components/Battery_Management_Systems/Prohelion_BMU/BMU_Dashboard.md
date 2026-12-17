---
title: BMU dashboard
description: "Read the Prohelion BMU dashboard: the summary row, status indicators, BMU state machine flowchart and the Node Telemetry table of CMU cell voltages."
type: reference
owner: Documentation
last_reviewed: 2026-12-17
---

# BMU dashboard

The Battery Management Unit (BMU) dashboard shows the data of a Prohelion Battery Management System (BMS).
It appears as a tab in the sidebar once you add a [Prohelion BMU](index.md) to the [Profile](../../../Getting_Started/Profiles.md).

<figure markdown>
![Prohelion BMU dashboard showing the summary row, cell graphs, status indicators and state flowchart](../../../images/prohelion_bmu.png)
<figcaption>Prohelion BMU</figcaption>
</figure>

The top section of the dashboard shows data from the BMU.
The **MORE DETAILS** banner appears once data has arrived from the BMU.
Select the banner to expand it and display telemetry from the Cell Management Units (CMUs).
All six BMU models share the banner and its **Node Telemetry** table, and show a **Device Info** tab when the BMU reports its device information.
The controls for the CAN signals and messages on the dashboard open the CAN signals and messages from the BMS in the [CAN database (DBC) viewer](../../../CAN_Utilities/CAN_Bus_DBC.md).

## BMU data

The D1000 Gen1, D1000 Gen2, M48 Gen1, M48 Gen2, and C48 Gen2 share a standard summary row at the top, with these values:

- The battery voltage (**BATTERY VOLTAGE**).
- The current, which is negative when it flows into the battery (**CURRENT**).
- The state of charge (SOC) as a percentage of the user-set pack capacity (**SOC %**).
- The minimum and maximum cell voltage in the pack (**MIN CELL** and **MAX CELL**).
- The minimum and maximum cell temperature in the pack (**MIN CELL TEMP** and **MAX CELL TEMP**).

The C20 Gen1 has a smaller summary row of its own, with **NET BATTERY MA**, **DC2DC MA**, **CELL 1 MV** to **CELL 4 MV**, **STATUS EVENTS**, and **CELL TEMP**.
The extra summary values, the groups of status lamps, and the state flowchart vary by model.

| Model | Summary row | Event lamps | State flowchart |
|---|---|---|---|
| D1000 Gen1 | Standard | **BATTERY EVENTS** | Yes |
| D1000 Gen2 | Standard, with **LOAD VOLTAGE** and **STATUS** | **BATTERY EVENTS** and **PRECHARGE FAIL REASON** | Yes |
| M48 Gen1 | Standard, with **LOAD VOLTAGE** | **BATTERY EVENTS** | Yes |
| M48 Gen2 | Standard, with **LOAD VOLTAGE** and **STATUS** | **BATTERY EVENTS** and **PRECHARGE FAIL REASON** | Yes |
| C48 Gen2 | Standard, with **LOAD VOLTAGE** and **STATUS** | **BATTERY WARNINGS** and **BATTERY FAULTS** | Yes |
| C20 Gen1 | Its own row | **BATTERY EVENTS** | No |

Below the summary row, graphs show the cell temperatures and voltages that the CMUs observe.
The D1000 Gen1, D1000 Gen2, and C20 Gen1 title them **CELL TEMPERATURE (°C)** and **NODE VOLTAGES (V)**.
The M48 Gen1 and M48 Gen2 title them **CELL TEMPERATURES (°C)** and **TOTAL NODE VOLTAGE (V)**.
The C48 Gen2 titles them **CELL TEMPERATURE (°C)** and **CELL VOLTAGES (V)**.
Hover over a graph to see the data in greater resolution.

On the D1000 Gen1, D1000 Gen2, M48 Gen1, and M48 Gen2, the **BATTERY EVENTS** lamps depend on the model and include:

- Cell over voltage and under voltage.
- Cell over temperature.
- Untrusted measurements.
- CMU and vehicle timeouts.
- An invalid SOC estimation.

On the C20 Gen1, the **BATTERY EVENTS** lamps are **CELL OVER VOLTAGE**, **CELL UNDER VOLTAGE**, **CELL OVER TEMP**, **CELL BALANCING**, **BMU COMMS TIMEOUT**, and **ESTOP PRESSED**.

On the D1000 Gen2, the **BATTERY EVENTS** lamps also include **HVIL** and **BJU**.
**HVIL** means the High-Voltage Interlock Loop is measuring a high impedance, which points to a connector failure.
**BJU** means the Battery Junction Unit (BJU) has not responded to requests for measurements.

The D1000 Gen2 and M48 Gen2 also show a separate **PRECHARGE FAIL REASON** group, with the reasons the BMS reports for a failed precharge.
The lamp names in that group differ by model.

The C48 Gen2 shows **BATTERY WARNINGS** and **BATTERY FAULTS** lamps in place of **BATTERY EVENTS**.
The warnings cover the keep-alive status, pack, charge, and discharge current, over and under temperature and voltage, and the FET and balancing temperatures.
The faults cover start-up, self-test, watchdog, shutdown, and configuration.
They also cover internal communications, the CMUs, and the cell and temperature counts.
Other faults cover mismatches between the cell, pack, and load voltages, current polarity and limits, temperature and voltage limits, die and FET temperatures, and precharge.
The faults also include the **CONFIG (ONGOING)** and **FOTA (ONGOING)** lamps.

Every model except the C20 Gen1 shows a flowchart of the BMU state machine under **BATTERY STATE**, with the current state in the grey box.
The states depend on the model and firmware.
The dashboard extends the D1000 Gen1 state machine with a Discovery state.
The hardware reference pages for the D1000 Gen1, D1000 Gen2, and M48 Gen1 describe their status flags, state machine, and configuration parameters.

| Model | Status flags | State machine | Configuration parameters |
|-------|--------------|---------------|--------------------------|
| D1000 Gen1 | [Transmitted CAN Packets](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen1/Communications_Protocol/Transmitted_CAN_Packets.md) | [BMS State Machine](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen1/Operation/BMS_State_Machine.md) | Not listed separately |
| D1000 Gen2, Firmware V1.2 | [Messages and Signals](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.2/Messages_and_Signals.md) (BMS Info message) | [State Machine](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.2/State_Machine.md) | [Configuration Parameters](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.2/Configuration_Parameters.md) |
| D1000 Gen2, Firmware V1.1 | [Messages and Signals](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.1/Messages_and_Signals.md) (BMS Info message) | [State Machine](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.1/State_Machine.md) | [Configuration Parameters](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen2/Firmware/V1.1/Configuration_Parameters.md) |
| M48 Gen1 | Not listed separately | [Software Specifications](../../../../../Battery_Management_Systems/Prohelion_BMS_M48_Gen1/Software_Specifications.md) | [Software Specifications](../../../../../Battery_Management_Systems/Prohelion_BMS_M48_Gen1/Software_Specifications.md) |

The M48 Gen2, C48 Gen2, and C20 Gen1 have no separate reference page.

## Node telemetry {#cmu-or-node-data}

The **Node Telemetry** table lists the connected CMUs and the voltage of each cell they monitor.
All six models share this table, with the same columns on every model:

- The CMU serial number (**Node Number**).
- The voltage of each cell in millivolts (**Cell 1 mV**, **Cell 2 mV**, and so on, for as many cells as the pack reports).

Before a cell count has arrived, the table shows four cell columns for a C20 Gen1 and eight for a D1000 Gen1.
It shows 16 for a C48 Gen2, and 14 for the D1000 Gen2, M48 Gen1, and M48 Gen2.
The PCB temperature and cell temperatures are readouts on each node's STATS panel, not columns in this table.
Only a D1000 Gen1 node has a PCB temperature (**PCB TEMP**).
A D1000 Gen1 or C20 Gen1 node has one cell-temperature sensor (**CELL TEMP**).
A D1000 Gen2, M48 Gen1, M48 Gen2, or C48 Gen2 node has four (**CELL TEMP 1** to **CELL TEMP 4**).
A negative voltage is a trust error, where the two redundant measurement channels disagree, and the table shows it as a positive number.
The value `-32768` indicates a cell position that the BMU has not configured as present, as described in [Transmitted CAN Packets](../../../../../Battery_Management_Systems/Prohelion_BMS_D1000_Gen1/Communications_Protocol/Transmitted_CAN_Packets.md).

<figure markdown>
![Node Telemetry table listing each CMU and the voltage of each cell it monitors](../../../images/node_data.png)
<figcaption>Prohelion CMU</figcaption>
</figure>

The colour of each voltage reading shows additional information.
Every cell shows its voltage in millivolts as text, except where the colour table says otherwise.
The balancing, zero state of charge, and critical thresholds need a loaded firmware configuration.

| Colour | Meaning | Text in the cell |
|---|---|---|
| Gold | The highest voltage cell. | The voltage |
| Light salmon | The lowest voltage cell. | The voltage |
| Pale blue | The cell is balancing, at or above the cell balancing voltage in the firmware configuration. | The voltage |
| Pale yellow | The cell is at or below the voltage that corresponds to zero state of charge, or is not present. | The voltage, or no text when the cell is not present |
| Red | The voltage is at or beyond the critical under-voltage or over-voltage threshold. | The voltage |
| Grey | The reading is outside the range the table displays. | No text |
| Yellow-green gradient | A cell with none of the conditions above. | The voltage |

To change the BMU configuration or flash its firmware, refer to [Update BMU configuration and firmware](Update_BMU_Configuration_and_Firmware.md).
