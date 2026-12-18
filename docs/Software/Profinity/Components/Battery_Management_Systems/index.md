---
title: Battery management systems
description: "Choose the Prohelion BMU component that matches your Battery Management System model, add it to a profile, and find the default CAN base address of each model."
type: index
owner: Documentation
last_reviewed: 2026-12-17
---

# Battery management systems

Profinity monitors and manages a Prohelion Battery Management System (BMS) through its Battery Management Unit (BMU), the main unit, which manages the pack's Cell Management Units (CMUs).
Each BMS model has its own component in the **Battery Management Systems** group, so select the one that matches your hardware.
Add only the BMU to the [profile](../../Getting_Started/Profiles.md), and its component reads the data of the whole BMS.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        BMU
    end
    Adapter["CAN adapter"]
    subgraph Profinity["Profinity"]
        Component["BMU component"] --> Dashboard["BMU dashboard"]
    end
    BMU --> Adapter --> Component
```
<figcaption>The BMU, which manages its CMUs, sends CAN messages through a CAN adapter, the BMU component in Profinity decodes them into tags, and the BMU dashboard shows the data for the whole BMS</figcaption>
</figure>

Each model's page describes how to add its component and what its settings do.

| Model | Description | Default base address |
|-------|-------------|----------------------|
| [D1000 Gen1](D1000_Gen1.md) | A 1000 V BMS with a BMU and CMUs on a dedicated CMU CAN bus. | `0x600` |
| [D1000 Gen2](D1000_Gen2.md) | A 1000 V BMS with a BMU, a Battery Junction Unit (BJU), and CMUs, available with Firmware V1.1 or V1.2. | `0x600` |
| [M48 Gen1](M48_Gen1.md) | A 48 V BMS. | `0x600` |
| [M48 Gen2](M48_Gen2.md) | The 48 V Generation 2 BMS. | `0x600` |
| [C48 Gen2](C48_Gen2.md) | The 48 V 100 A 16S BMS. | `0x600` |
| [C20 Gen1](C20_Gen1.md) | The 20 V Generation 1 BMS. | `0x100` |

A larger or split pack, such as one used in racing, can have two or more BMUs.
Add each BMU as its own component with its own base address.

The [Prohelion BMS documentation](../../../../Battery_Management_Systems/index.md) describes the hardware.
To read the pack data, refer to the [BMU dashboard](BMU_Dashboard.md).
To change a BMU's firmware settings or update its firmware, refer to [Update BMU configuration and firmware](Update_BMU_Configuration_and_Firmware.md).
