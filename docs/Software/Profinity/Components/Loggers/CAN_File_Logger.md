---
title: CAN File Logger
description: "Record every CAN bus message to a text file on the Profinity computer, choose the Prohelion or Tritium layout, and download the files from the dashboard."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# CAN File Logger

The **CAN File Logger** records every native CAN bus message that Profinity receives or sends, and writes it to a text file on the computer that runs Profinity.
It sits in the **Loggers** group, and every edition includes it.
To send the same files to a remote server, use the [CAN SFTP Logger](CAN_SFTP_Logger.md).

The logger records the bus itself, so it needs no tag collection.
To record the values of [tags](../../Tags/index.md) instead, use the [TAG File Logger](Tag_File_and_SFTP_Loggers.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Adapter["CAN adapter"]
    end
    subgraph Profinity["Profinity"]
        Logger["CAN File Logger"] --> Files["Log files"]
    end
    Adapter --> Logger
```
<figcaption>The CAN File Logger writes the messages that pass through a CAN adapter to log files on the computer that runs Profinity</figcaption>
</figure>

## Quick start

You need a [CAN adapter](../CAN_Bus_Protocols/index.md) connected to a CAN bus that carries traffic, because the logger writes a line only when a message arrives.

1. Select **ADD COMPONENT**, then select **CAN File Logger** in the **Loggers** group.
2. Keep **Name** as `CAN File Logger`, or enter a name that is unique in the profile.
3. Select **ADD COMPONENT** at the bottom of the dialog. **Auto connect** is on by default, so the logger starts at once.
4. On the logger dashboard, check that **STATUS** shows **On**.
5. Select **FILE LOGS REPOSITORY** under **DOWNLOAD VIA**, and open the newest file. Each line after the header is one CAN message.

## Settings

The settings dialog has the **Settings**, **Rotation & archive**, and **Security** tabs.
The **Settings** tab shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Logger settings** group.

<figure markdown>
![The CAN File Logger settings dialog on its Settings tab, with the Component identifier and Logger settings groups, File format set to Prohelion, and the Rotation & archive and Security tabs beside it](../../images/can-file-logger-settings.png)
<figcaption>CAN File Logger settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `CAN File Logger` | The name of the logger, which must be unique in the profile, ignoring capitals. It also names the folder that holds the log files. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Update interval (seconds)** | **Logger settings** | Time | `10` | How often the logger checks whether a file is due to rotate by time, from 1 to 86400 seconds. The logger writes each message as it arrives, whatever the interval. |
| **Auto connect** | **Logger settings** | On or off | On | Starts the logger when the profile loads. When it is off, select **Start Logger** from the component's menu. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **File format** | **Logger settings** | Choice | **Prohelion** | The layout of each line, **Prohelion** or **Tritium**, as described in [File formats](#file-formats). |

The **Rotation & archive** tab starts a new file by time or size and keeps the old files in an archive.
[File logger rotation, archive, and SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md) describes its settings.

## Where the logger keeps its files

The logger writes its files to the `can_bus_logs` folder, in a folder named after the profile and then one named after the logger.
Refer to the [artefacts directory](../../Installation/Artifacts_Directory.md) for where `can_bus_logs` sits on each platform.

Each time the logger starts or the file rotates, the logger begins a new file named `raw_data_log_` followed by the date and time, such as `raw_data_log_20261217-091502.txt`.
Every file uses the `.txt` extension, whichever format it holds.

## File formats {#file-formats}

Both formats are plain text, with a header line and then one line per CAN message, and the fields separated by commas and padded with spaces.
**Prohelion** has a **Sent/Rec** column that says whether Profinity sent or received the message, and **Tritium** leaves that column out.

The Prohelion header is:

```text
Recv time     , Packet num, Sent/Rec, ID        , flags, data              , float[1]       , float[0]       , sender addr
```

The Tritium header is:

```text
Recv time     , Packet num, ID        , flags, data              , float[1]       , float[0]       , sender addr
```

| Column | Holds |
|---|---|
| `Recv time` | The local time of day the message was logged, to the millisecond, such as `09:15:02.123`. |
| `Packet num` | The number of the message in the file, counting from 1. |
| `Sent/Rec` | `Sent` or `Received`. Prohelion format only. |
| `ID` | The CAN identifier in hexadecimal, such as `0x403`. |
| `flags` | `E` for an extended identifier, `R` for a remote request, `FD` for a CAN FD frame, and `BRS` for a bit rate switch. Blank for a standard frame. |
| `data` | The data bytes in hexadecimal, last byte first, such as `0x4248000000000000`. |
| `float[1]`, `float[0]` | Bytes 4 to 7 and bytes 0 to 3 of the data, each read as a 32-bit floating-point number. Blank when the message is too short. |
| `sender addr` | The IP address of the network adapter that delivered the message. Blank for other adapters. |

Both formats can be played back with the CAN Data Log Replayer, as described in [How to replay CAN bus logs](../../How_To_Guides/Replay_CAN_Logs.md).
A Tritium file has no **Sent/Rec** column, so the replayer plays every message in it as received.
Keep **Prohelion** unless the file is read by a tool that expects the Tritium layout.

## Download the logged files

Select **FILE LOGS REPOSITORY** under **DOWNLOAD VIA** on the logger dashboard.
A new browser tab lists the logger's files, and selecting a file downloads it.
Opening the list needs the **Replay CAN logs** permission, as described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

<figure markdown>
![The CAN File Logger dashboard with STATUS On, a FILE LOGS REPOSITORY link under DOWNLOAD VIA, and a chart of messages logged per second](../../images/file_logger.png)
<figcaption>CAN File Logger dashboard</figcaption>
</figure>

## Example

Add this item under `components:` in the `profile.yaml` file of the profile.
Refer to [Profile folders](../../Administration/Profile_Folders.md) for where that file sits.

```yaml
- component:
    type: CANFileLogger
    id: CANFileLogger1
    name: CAN File Logger
    tagTreeParentPath: /
    intervalSec: 10
    fileFormat: Prohelion
    autoConnect: true
```

This logger writes the Prohelion format and starts when the profile loads.
Use `fileFormat: Tritium` for the Tritium format.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **STATUS** shows **Off** | **Auto connect** is off, or the logger was stopped. | Select **Start Logger** from the component's menu. |
| The file holds only the header line | No CAN messages reach Profinity. | Check that the CAN adapter is connected and that messages appear in the **SEND & RECEIVED CAN** window, as described in [Send / receive CAN bus messages](../../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md). |
| **FILE LOGS REPOSITORY** opens a page that reads "You do not have permission to access this resource." | Your role lacks the **Replay CAN logs** permission. | Ask an administrator to add **Replay CAN logs** to your role. |

To send the files to a remote server, refer to the [CAN SFTP Logger](CAN_SFTP_Logger.md).
