---
title: Log tags to a file
description: Record tag values to a CSV or JSON Lines file with the TAG File Logger or TAG SFTP Logger so that the recording can be replayed later.
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# Log tags to a file

Profinity can record the values of your tags to a file.
It can replay that recording later.
A tag-driven [collection](../Collections/index.md), [rule](../Rules/index.md), [alert](../Alerts.md), or [dashboard](../../Customising_Profinity/Dashboards/index.md) then behaves as it did when Profinity captured the data.
This is the tag-layer equivalent of [Log / replay CAN bus messages](../../CAN_Utilities/Logging_Replaying_CAN_Bus_Messages.md), and it works with any tag, including those decoded from CAN.

The **TAG File Logger** records tags.
To send the files to a remote server over Secure Shell (SSH) File Transfer Protocol (SFTP), use the **TAG SFTP Logger** instead.

Adding a logger and selecting its collections needs **Modify components**.
Starting it needs **Allow component actions**.

To record tags:

1. Add the logger with the tag collections to record under **Collections**, as the [Tag file and SFTP loggers quick start](../../Components/Loggers/Tag_File_and_SFTP_Loggers.md#quick-start) describes.
   The logger writes only the tags in those collections, at every quality.
2. Choose the **File format** in the logger's settings, with replay in mind. The default is **CSV**.
   The replayer accepts both `CSV` (comma-separated values, `.txt`) and `JSON Lines` (`.jsonl`).
3. If the logger shows **Off**, start it with the **Start Logger / Stop Logger** toggle in its actions.
   A logger added without a collection stays stopped, and saving its settings leaves a stopped logger stopped.

For the full list of settings, including the **Logging mode**, rotation, and archive options, refer to [Tag file and SFTP loggers](../../Components/Loggers/Tag_File_and_SFTP_Loggers.md).
For the SFTP connection and the rotation and archive settings, refer to [File logger rotation, archive, and SFTP settings](../../Components/Loggers/File_Logger_Rotation_Archive_and_SFTP.md).

To check it worked, look in the `tag_logs/<profile name>/<logger name>/` folder on the instance for a new log file, which holds rows for the tags in your collections.
Refer to [Artefacts directory](../../Installation/Artifacts_Directory.md) for where `tag_logs/` sits on each platform.
To play a recording back, refer to [Replay a tag log](Replay_a_Tag_Log.md).
