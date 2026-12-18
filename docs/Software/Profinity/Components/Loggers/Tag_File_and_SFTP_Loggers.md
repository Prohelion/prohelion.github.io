---
title: Tag file and SFTP loggers
description: "Log selected tag collections to local CSV or JSON Lines files, or send them to a remote SFTP server, with logging mode, interval, and file format settings."
type: component
owner: Documentation
last_reviewed: 2026-11-22
---

# Tag file and SFTP loggers

The **TAG File Logger** and the **TAG SFTP Logger** write the values of the [tags](../../Tags/index.md) in selected [tag collections](../../Tags/Collections/index.md) to a file as comma-separated values (CSV) or JSON Lines.
The TAG File Logger writes the file to the local file system of the machine running Profinity.
The TAG SFTP Logger transmits it to a remote Secure Shell (SSH) File Transfer Protocol (SFTP) server.
You add each to a [Profile](../../Getting_Started/Profiles.md) as its own component under **Loggers**, and every edition includes both.

A logger only writes data out for later retrieval, so history that Profinity must read back belongs in a [historian](../Historians/index.md).
CSV and JSON Lines files under `tag_logs/` are for opening or shipping as files.
Queryable history on the host belongs in the [TAG Local Historian](../Historians/TAG_Local_Historian.md) under `tag_history/`, or in another historian you designate.

<figure markdown>
```mermaid
flowchart LR
    Source["Tag collections"] --> File["TAG File Logger"] --> Files["Local log files"]
    Source --> Sftp["TAG SFTP Logger"] --> Server["SFTP server"]
```
<figcaption>The TAG File Logger writes the values in tag collections to log files on the local file system, and the TAG SFTP Logger transmits them to an SFTP server</figcaption>
</figure>

Both loggers have **Auto connect**, which is on by default, so a logger begins logging when the Profile loads.
Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md) for how it behaves.

The TAG File Logger has no destination setting.
It creates its files under the Profinity tag log directory (`tag_logs/`), in a folder named after the Profile and the component.
Refer to the [artefacts directory](../../Installation/Artifacts_Directory.md) for where that directory sits on each platform.
The TAG SFTP Logger needs the remote server settings described in [File logger rotation, archive, and SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md), which also covers rotating, archiving, and compressing the log files.

## Quick start

This quick start covers the **TAG File Logger**. The TAG SFTP Logger also needs remote server settings, described in [File logger rotation, archive, and SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md).

1. Create a tag collection that holds the tags to log, as described in [Tag collections](../../Tags/Collections/index.md).
2. Add a **TAG File Logger** from the **Loggers** group, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).
3. Under **Collections**, add the collection from step 1. The logger needs a collection before it can start.
4. Leave **Logging mode** as **Snapshot**, **Update interval (seconds)** as 10 and **File format** as **CSV**, unless you need other values.
5. Select **ADD COMPONENT** at the bottom of the dialog. Leave **Auto connect** on, which is its default, so the logger starts when the profile loads.
6. On the Logger Dashboard, check that **STATUS** shows **On**.
7. Select **TAG LOGS REPOSITORY** on the Logger Dashboard and open the file. The first line is a header row. Each sample line shows a tag ID and its quality, such as Good.

## Settings

Both loggers log the values of the tags in the collections selected in **Collections**.
They write every sample with its quality.
A Stale tag keeps its last value, and a tag that is Unavailable or Bad is written with its quality and an empty value.
A tag that holds text, a date, an identifier, or a list is written as text, with its kind in `ValueType`, and a list is JSON text such as `[0,500,1000]`.
For what every destination holds for each kind of tag, refer to [What each destination holds for a tag](../Logging_Modes.md#what-each-destination-holds-for-a-tag).
A logger shows **Off** and needs a collection before it can start, so create and select a collection first.

The settings dialog has the **Settings**, **Rotation & archive**, and **Security** tabs.
On the TAG File Logger, the **Settings** tab shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Logger settings** group.
The capture has a collection selected and an example **Update interval (seconds)**, and the table gives the defaults.
On the TAG SFTP Logger, the **Settings** tab shows **Component identifier**, then the **Remote server settings** and **Logger settings** groups.

<figure markdown>
![The TAG File Logger settings dialog on its Settings tab, with the Component identifier and Logger settings groups, and the Rotation & archive and Security tabs beside it](../../images/tag-file-logger-settings.png)
<figcaption>TAG File Logger settings</figcaption>
</figure>

The **Logger settings** group holds the settings in the following table, in this order on both loggers.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Update interval (seconds)** | **Logger settings** | Time | 10 | The seconds between writes. The value must be between 1 and 86400. The dialog refuses a value outside this range and shows "The field IntervalSec must be between 1 and 86400." Refer to [Logging modes](../Logging_Modes.md) for how each mode uses it. |
| **Collections** | **Logger settings** | Choice | None | One or more [tag collections](../../Tags/Collections/index.md) to log. The picker shows display names (and group path); the profile stores the collection id. The logger needs at least one collection before it can start. |
| **Auto connect** | **Logger settings** | On or off | On | Starts the logger when the profile loads. When it is off, select **Start Logger** from the component's menu. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Logging mode** | **Logger settings** | Choice | **Snapshot** | **Snapshot**, **On change** or **Everything**. Refer to [Logging modes](../Logging_Modes.md) for what each mode writes. |
| **File format** | **Logger settings** | Choice | **CSV** | **CSV** or **JSON lines**. Refer to [File formats](#file-formats). |

**Rotate by** and the archive settings are on the **Rotation & archive** tab of both loggers, and [File logger rotation, archive, and SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md) describes them with the remote server settings.

### File formats {#file-formats}

- **CSV** writes one row per sample, with the header `Recv time,TagId,ValueType,Value,UtcTimestamp,Quality,Reason,Message`. The file uses a `.txt` extension.
- **JSON lines** writes one JSON object per line. The file uses a `.jsonl` extension.

`Recv time` is the local time the line was written.
`UtcTimestamp` is the timestamp carried by the tag sample, so the two can differ.

## What a logged line looks like

Each sample is one line.
For example, a motor speed tag is written like this in CSV:

```text
Recv time,TagId,ValueType,Value,UtcTimestamp,Quality,Reason,Message
2026-10-18T09:15:02.1234567+10:00,Inverter/DBC/Status/Speed,Double,23.4,2026-10-18T09:15:02.0000000Z,Good,ok,
```

and like this in JSON Lines, where the `t` field is the time the line was written:

```json
{"t":"2026-10-18T09:15:02.1234567+10:00","tagId":"Inverter/DBC/Status/Speed","valueType":"Double","value":23.4,"utcTimestamp":"2026-10-18T09:15:02.0000000Z","quality":"Good","reason":"ok","message":null}
```

A tag that is Unavailable or Bad is written with its quality and an empty value, so the file shows the gap.

## Download the logged files

Once a log file has been created, select the link on the Logger Dashboard to download it from Profinity.
A TAG File Logger shows this link as **TAG LOGS REPOSITORY**.

To record tags for a later replay, refer to [Log tags to a file](../../Tags/Tag_Logs/Log_Tags_to_a_File.md), and to send the same collections to a database, refer to [How to log data to InfluxDB](../../How_To_Guides/Log_Data_to_InfluxDB.md).

Add this item under `components:` in the `profile.yaml` file of the profile.

```yaml
- component:
    type: TagChangeFileLogger
    id: TagChangeFileLogger1
    name: TAG File Logger
    tagTreeParentPath: /
    fileFormat: Csv
    intervalSec: 10
    logType: Snapshot
    autoConnect: true
    collections:
    - collectionName: YOUR_COLLECTION_ID
```

Replace `YOUR_COLLECTION_ID` with the `id` of a collection in the profile's `collections.yaml` file.
Use `fileFormat: JsonLines` for JSON Lines.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **STATUS** shows **Off** on the Logger Dashboard | No tag collection is selected under **Collections**, and the logger needs one before it can start | Add the collection that holds the tags under **Collections**, then check that **STATUS** shows **On**. |
| A line has an empty `Value` and a `Quality` of Unavailable or Bad | The tag was Unavailable or Bad when the sample was taken, so the logger writes its quality and no value | Check that the component that provides the tag is connected, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md). |

