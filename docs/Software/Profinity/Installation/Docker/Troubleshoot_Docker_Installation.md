---
title: Troubleshoot Profinity in Docker
description: "Fix lost configuration after an image update, mount permission errors, a missing Tritium adapter, and SocketCAN interfaces that are not visible in Docker."
type: reference
owner: Documentation
last_reviewed: 2026-10-15
---

# Troubleshoot Profinity in Docker

This page lists symptoms on a Profinity container installed with [Install Profinity with Docker](./index.md).
Each row gives the cause and the fix.

| What you see | Cause | What to do |
|--------------|-------|------------|
| The profile and configuration are back to their defaults after an image update | No host folder is mounted at the artefacts directory, `/var/lib/prohelion/profinity`. Profinity wrote the data inside the container, and the data went with the container when you replaced it. | Mount a host folder at that path, and restore the files from your backup. |
| Profinity fails to start with a permission error on the mounted directory | The `app` user cannot write to the directory. | Change the ownership or permissions of the host directory. |
| A Tritium adapter is not found | Port `4876` is not published for UDP. | Publish port `4876` for UDP as well as TCP, or use host networking. |
| The host's SocketCAN interfaces are not visible inside the container | Docker does not expose the host interfaces to the container. | Expose them to Docker, as described under [Expose devices to the container](./index.md#expose-devices-to-the-container). |

For the ports and the data directory, refer to [Docker ports and data directory](./Docker_Ports_and_Data_Directory.md).
