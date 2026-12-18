---
title: Historians
description: "Choose a historian to store tag history locally, in InfluxDB, or in a SQL database, and set which one answers long-range history queries."
type: concept
owner: Documentation
last_reviewed: 2026-11-01
---

# Historians

A **historian** is a logging component that writes the history of your [tags](../../Tags/index.md) to a database.
Unlike a [logger](../Loggers/index.md), it can also read that history back through the APIs.

The historian answers [dashboards](../../Customising_Profinity/Dashboards/index.md), trend charts and integrations that ask for long-range tag history, so a profile that needs more than the recent in-memory values needs one.
Each historian selects the tags it records through [collections](../../Tags/Collections/index.md), and requires the **Historians** licensed feature, included in the **Desktop**, **Server** and **Enterprise** editions.
[Licensing](../../Licensing.md) shows whether it is available on your instance.

<figure markdown>
![Data out of Profinity: historians, publishers and subscribers, loggers and the ThingsBoard Logger](../../images/diagram-data-out.png)
<figcaption>Data out of Profinity. Historians (TAG Local, InfluxDB v2, InfluxDB v3, TAG SQL) store and read data back.
Publishers and subscribers (Message Queuing Telemetry Transport, or MQTT, and Webhook) stream it in both directions.
Loggers (file, Secure Shell File Transfer Protocol (SFTP), InfluxDB v1, Prometheus, and the ThingsBoard Logger) stream it out.</figcaption>
</figure>

- [TAG Local Historian](TAG_Local_Historian.md): store history in a managed SQLite file on the Profinity host, with no connection string.
- [InfluxDB historians](InfluxDB_Historians.md): store history in an InfluxDB v2 server (bucket and organisation) or an InfluxDB v3 server (database), and choose the one that matches your server version.
- [TAG SQL Historian](TAG_SQL_Historian.md): store history in a SQLite, SQL Server / Azure SQL, PostgreSQL, MySQL, or Oracle table that you configure with a connection string.

Every historian stores tags that hold text, such as the findings of an [AI Technician](../../Profinity_AI/AI_Technicians/AI_Technician.md#keep-a-history-of-findings), as well as tags that hold a number.
For what each historian holds for each kind of tag, refer to [What each destination holds for a tag](../Logging_Modes.md#what-each-destination-holds-for-a-tag).

## Designated historian

More than one historian can write in the same profile, but exactly one of them answers long-range tag and history queries. A second historian is for logging different collections in different historians. Retrieval still uses only one of them.
Enable **Designated tag historian reader** on that one component and leave it disabled on the others.
A new [TAG Local Historian](TAG_Local_Historian.md) has this setting on by default so a simple profile can answer history queries with only this checkbox.

<figure markdown>
```mermaid
flowchart LR
    subgraph Profinity["Profinity"]
        Tags --> Collections["Tag collections"]
        Collections --> Historian["Each historian"]
    end
    subgraph Store["Databases"]
        History["Tag history"]
    end
    Historian --> History
    History --> Queries["History queries"]
```
<figcaption>Tag history is written by each historian, and long-range history queries are answered from the store of the historian that has Designated tag historian reader enabled</figcaption>
</figure>

If no component is designated, or more than one is, Profinity has no store to read history from and does not answer long-range queries.
In that case, a dashboard shows only the values in memory, and the **Live** and **View at a time** control does not appear in its title bar.
The page for each historian describes **Designated tag historian reader**: [TAG Local Historian](TAG_Local_Historian.md), [InfluxDB historians](InfluxDB_Historians.md) and [TAG SQL Historian](TAG_SQL_Historian.md).

Dashboards use the designated historian for older values in a chart window, and for viewing a dashboard at a past time, as described in [View a dashboard at a past time](../../How_To_Guides/View_Dashboard_at_a_Past_Time.md).
To set up logging, refer to [How to configure data logging](../../How_To_Guides/Configure_Data_Logging.md).
