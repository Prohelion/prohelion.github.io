---
title: How to replay CAN bus logs
description: "Replay recorded CAN bus messages from a log file to test dashboards, rules, and components in Profinity without live CAN hardware."
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# How to replay CAN bus logs

Replay recorded CAN bus messages in place of live CAN bus data and a CAN bus adapter, to test dashboards, rules, and custom components, or to debug a component configuration against a recording.
The CAN Data Log Replayer replays log files that were recorded earlier in Profinity.
For how to record a log, refer to [Log / replay CAN bus messages](../CAN_Utilities/Logging_Replaying_CAN_Bus_Messages.md).

Before you start, you need:

- Profinity running.
- A recorded CAN bus log file.
  It comes from the [CAN File Logger](../Components/Loggers/CAN_File_Logger.md) or the [CAN SFTP Logger](../Components/Loggers/CAN_SFTP_Logger.md), or it is the `example_log.csv` supplied with Profinity, in the `can_bus_logs/replay` folder.
  SFTP is the Secure Shell (SSH) File Transfer Protocol.
  Logs from InfluxDB or Prometheus cannot be replayed, so use a File or SFTP logger to record logs for later replay.
- The **Replay CAN logs** permission (refer to [Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md)), which provides the **CAN LOG REPLAY** side-menu entry and also turns on **View CAN data**.
- A profile whose components match the recording. Only components whose CAN addresses match the logged messages receive data. `example_log.csv` carries the CAN traffic of the Example Profile's components, so load the Example Profile first (refer to the [Quick start guide](../Getting_Started/Quick_Start.md)).

## Replay a log

!!! warning "Replay mixes with live traffic"
    Profinity processes replayed messages as if it had received them from the bus.
    Tags, dashboards, rules, and alerts react to them alongside any live traffic from a connected adapter.
    Disconnect the adapter, or isolate the live hardware from the bus, before you replay a log.
    Otherwise the live and replayed values compete.

The replayer lists only the `can_bus_logs/replay/` folder in the [artefacts directory](../Installation/Artifacts_Directory.md), which sits in a different place on each platform.
To replay a log:

1. Select **CAN UTILITIES** in the side menu, then **CAN LOG REPLAY**.
   The CAN Data Log Replayer opens and lists the available log files.
2. If the log file is not listed, for example a file recorded earlier or on another Profinity instance, add it in one of two ways:
    - Copy it into the `can_bus_logs/replay/` folder, creating the folder first if it does not exist.
    - Use the **Upload CAN log files** control and select the file.

   The file then appears in the list.
3. Select the log file in the list, then select **Play**.
   Replayed messages appear in the CAN Activity panel, which [How to send and receive CAN bus messages](./Send_Receive_CAN_Bus.md) describes.
   Components receive the messages, dashboards update, and the slider shows the position in the log.

An uploaded file must have a `.csv` or `.txt` extension, otherwise the upload is refused with "Your file must have an extension of .txt or .csv".
The upload is also refused if a log with the same name already exists.
To keep the existing log, rename the new file.

To replace the existing log, first copy it from the `can_bus_logs/replay/` folder to a safe location, because deleting a log cannot be undone.
Then delete the existing log with the trashcan icon, and upload the new file.

<figure markdown>
![The CAN LOG REPLAY page with the Upload CAN Log files control, the pause, stop and loop buttons and position slider for the selected log, and a table of log files with a trashcan icon on each row](../images/log_replayer.png)
<figcaption>CAN Data Log Replayer</figcaption>
</figure>

A short clip shows steps 1 and 3 with `example_log.csv`, ending on the Example Profile home page as its values change.

<figure markdown>
<video controls muted preload="metadata" width="100%">
  <source src="../video/replay-a-can-log.mp4" type="video/mp4">
  Your browser does not support the video tag. The steps are written out above.
</video>
<figcaption>Replaying the example CAN log</figcaption>
</figure>

??? note "Transcript"
    Replay the example CAN log

    1. Select CAN UTILITIES in the side menu, then CAN LOG REPLAY.
    2. Select example_log.csv in the list.
    3. Select Play, the Replay CANBus Log button.
    4. Open the home page.
    5. Components receive the messages and the dashboard values change.

## Control the replay

While a replay plays, the position slider moves through the log.
You can drag the slider at any time, including during playback.
If you release the handle during playback, the replay jumps to that point and continues playing.
If the replay is paused or stopped, the handle sets the position that **Play** resumes from.

**Pause** suspends the replay, and **Play** resumes it.
**Stop** ends the replay, and **Loop** replays the log continuously.
The trashcan icon deletes a log file from the list, which is separate from controlling a replay.

## If nothing happens

| What you see | Cause | What to do |
|---|---|---|
| An uploaded log does not play. | Only a CAN message log recorded by a File or SFTP logger can be replayed, so a file of another kind does not play. | Record the log with the [CAN File Logger](../Components/Loggers/CAN_File_Logger.md) or the [CAN SFTP Logger](../Components/Loggers/CAN_SFTP_Logger.md). |
| The **CAN LOG REPLAY** entry is missing from the side menu. | The signed-in user lacks the **Replay CAN logs** permission. | Give the user the **Replay CAN logs** permission, which is described in [Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md). |
| The replay runs, but the dashboards stay empty. | No component in the active profile listens to the replayed CAN IDs. | Load the profile that the log was recorded against. |

Recorded tag values are replayed separately with **TAG LOG REPLAY**, described in [Replay a tag log](../Tags/Tag_Logs/Replay_a_Tag_Log.md).

To check a Custom Component against its CAN database (DBC) file with recorded messages, refer to [Using a Custom Component](../Components/Custom_Components/Using_a_Custom_Component.md#check-the-component).
