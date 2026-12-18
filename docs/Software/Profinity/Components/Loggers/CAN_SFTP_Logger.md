---
title: CAN SFTP Logger
description: "Record every CAN bus message to a text file and upload each finished file to a remote SFTP server, with the rotation setting that decides when files are sent."
type: component
owner: Documentation
last_reviewed: 2026-12-17
---

# CAN SFTP Logger

The **CAN SFTP Logger** records every native CAN bus message that Profinity receives or sends, and uploads each finished file to a remote Secure Shell (SSH) File Transfer Protocol (SFTP) server.
It sits in the **Loggers** group, and every edition includes it.
It writes the same files as the [CAN File Logger](CAN_File_Logger.md), which describes the Prohelion and Tritium file formats and the columns of each line.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Adapter["CAN adapter"]
    end
    subgraph Profinity["Profinity"]
        Logger["CAN SFTP Logger"]
    end
    subgraph Server["SFTP server"]
        Files["Log files"]
    end
    Adapter --> Logger --> Files
```
<figcaption>The CAN SFTP Logger in Profinity takes the messages from the CAN adapter and sends each finished log file to an SFTP server</figcaption>
</figure>

## Quick start

You need a CAN adapter connected to a CAN bus that carries traffic, and the address, sign-in, and upload folder of an SFTP server.

1. Select **ADD COMPONENT**, then select **CAN SFTP Logger** in the **Loggers** group.
2. Under **Remote server settings**, enter **Remote host**, **Remote server username**, **Remote server password**, and **Remote directory**. Change **Remote port** if the server does not use port 22.
3. On the **Rotation & archive** tab, set **Rotate by** to **Time**, and set **Rotation interval (seconds)** to how often the logger sends a file, such as `3600` for every hour.
4. Select **ADD COMPONENT** at the bottom of the dialog. **Auto connect** is on by default, so the logger starts at once.
5. On the logger dashboard, check that **STATUS** shows **On**.
6. After the first rotation interval, check that a file named `raw_data_log_` followed by the date and time is in the remote directory on the server.

## Settings

The settings dialog has the **Settings**, **Rotation & archive**, and **Security** tabs.
The **Settings** tab shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Remote server settings** and **Logger settings** groups.
The capture holds example server values and a masked password.

<figure markdown>
![The CAN SFTP Logger settings dialog on its Settings tab, with the Component identifier, Remote server settings, and Logger settings groups, the password masked, and the Rotation & archive and Security tabs beside it](../../images/can-sftp-logger-settings.png)
<figcaption>CAN SFTP Logger settings</figcaption>
</figure>

The **Remote server settings** group holds **Remote host**, **Remote port**, **Remote server username**, **Remote server password**, and **Remote directory**.
[File logger rotation, archive, and SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md) describes them, with the settings on the **Rotation & archive** tab.
This table covers the rest of the **Settings** tab.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | `CAN SFTP Logger` | The name of the logger, which must be unique in the profile, ignoring capitals. It also names the local folder that holds the files before the logger sends them. Required. |
| **Tag tree path** | **Component identifier** | Text | `/` | The parent folder of the component in the tag tree. Refer to [Nest a component in the tag tree](../../Tags/Selecting_Tags/Nest_a_Component_in_the_Tag_Tree.md). |
| **Update interval (seconds)** | **Logger settings** | Time | `10` | How often the logger checks whether a file is due to rotate by time, from 1 to 86400 seconds. The logger writes each message as it arrives, whatever the interval. |
| **Auto connect** | **Logger settings** | On or off | On | Starts the logger when the profile loads. When it is off, select **Start Logger** from the component's menu. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **File format** | **Logger settings** | Choice | **Prohelion** | The layout of each line, **Prohelion** or **Tritium**, as described in [File formats](CAN_File_Logger.md#file-formats). |

## When the logger sends files

The logger writes to a file on the computer that runs Profinity, and uploads each finished file.
A file finishes when it rotates.
If the logger stops before a file finishes, it uploads that file the next time it starts.
**Rotate by** defaults to **No rotation**.
To have the logger send files while it runs, set **Rotate by** to **Time** or **File size** on the **Rotation & archive** tab.

After a file uploads, the logger deletes its local copy.
If an upload fails, the file stays in the `archive` folder beneath the logger's folder in `can_bus_logs`, and **STATUS** shows **Error** until the next upload succeeds or the logger restarts.
Refer to the [artefacts directory](../../Installation/Artifacts_Directory.md) for where `can_bus_logs` sits on each platform.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| No files reach the server while the logger runs | **Rotate by** is **No rotation**, so a file finishes only when the logger stops and starts again. | Set **Rotate by** to **Time** or **File size** on the **Rotation & archive** tab. |
| **STATUS** shows **Error** | The last upload failed, and the file stays in the local `archive` folder. | Read the reason on the [Logs](../../Administration/Logs_Config.md) page under **ADMIN**, then check the host, port, sign-in, and remote directory. |
| The dialog shows a message that starts "Remote directory must be a relative path" | **Remote directory** starts with `/`. | Remove the leading `/`, as described in [SFTP settings](File_Logger_Rotation_Archive_and_SFTP.md#sftp-settings). |
| **STATUS** shows **Off** | **Auto connect** is off, or a user stopped the logger. | Select **Start Logger** from the component's menu. |

To keep the files on the Profinity computer instead, refer to the [CAN File Logger](CAN_File_Logger.md).
