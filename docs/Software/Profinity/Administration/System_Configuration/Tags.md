---
title: Tags
description: "Set the limits on the in-memory tag history buffer, including points per tag, total points and time to live, on the Tags tab."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Tags

Profinity keeps a rolling in-memory history of recent tag values.
Dashboard charts use it, and so do the recent-history queries described under [Application Config](Application_Config.md).
The Tags tab sets the limits on that buffer, so that it stays bounded on a busy instance.
Profinity holds the tag history in memory only.
Restarting Profinity clears it, and it refills as new values arrive.

Saving changes on any System Configuration tab restarts Profinity.
Refer to [System Configuration](index.md) for what to expect.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| **Max points per tag** | Whole number | 1500 | The most samples kept for a single tag. When a tag goes over this limit, Profinity removes its oldest samples. |
| **Max total points (all tags)** | Whole number | 100000 | The most samples kept across all tags. |
| **Share eviction budget across tags** | Checkbox | Ticked | When ticked, Profinity enforces the total limit by dropping the oldest samples across all tags, rather than per tag. |
| **Point TTL (minutes)** | Whole number | 60 | Profinity prunes samples older than this. |
| **Max dynamically tracked tags** | Whole number | 200 | The most tags tracked on demand, such as by a dashboard that has just opened. Over this limit, Profinity drops the least recently used tags. |
| **Dynamic track inactivity TTL (minutes)** | Whole number | 45 | Profinity removes a dynamically tracked tag that nobody has used for this long. |

TTL stands for time to live.

Whole number values must be at least 1.
A value of 0 makes Profinity use the default.
The maximums are 10,000,000 points per tag, 100,000,000 points in total, 1,000,000 dynamically tracked tags, and 100,080 minutes for the TTL settings.
