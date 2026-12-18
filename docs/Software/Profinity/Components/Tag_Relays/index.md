---
title: Tag Relays
description: "Share live tags between Profinity instances with a Tag Relay Sender and a Tag Relay Receiver, over HTTPS or MQTT."
type: index
owner: Documentation
last_reviewed: 2026-10-14
---

# Tag Relays

The **Tag Relays** category contains the two components that share tags between Profinity instances, so a head office can watch many sites, vehicles, or installations from one central instance.
Both require the **Data Relay** licensed feature on the instance they run on, as described in [Licensing](../../Licensing.md).
For what a relay is, how tags are mounted, collision rules and known limitations, refer to the [Tag relay](../../Tags/Tag_Relay.md) concept page.

- [Tag Relay Sender](Tag_Relay_Sender.md) runs on the site instance that owns the tags and sends a snapshot of the tags in selected [collections](../../Tags/Collections/index.md) at a fixed interval.
- [Tag Relay Receiver](Tag_Relay_Receiver.md) runs on the central instance and mounts the incoming tags as read-only tags under a prefix that identifies the sending site.

Tag Relay works between Profinity instances only and does not use Sparkplug.
If the other end is a third-party Sparkplug B source, use the [MQTT Subscriber](../Publishers_and_Subscribers/MQTT_Subscriber.md) instead.

## Set up a tag relay

Set up a first relay so that tags on a sending instance appear on a receiving instance.
The relay uses HTTPS or MQTT, and the HTTPS procedure comes first.
The HTTPS protocol also needs a [service account](../../Administration/Users_and_Access/Service_Accounts.md) on the receiving instance, with a role that holds the **Receive external tags** permission.

!!! note "Both ends default to HTTPS"
    A new **Tag Relay Sender** and a new **Tag Relay Receiver** both default to **HTTPS**.
    Leave both on **HTTPS**, or set both to **MQTT**.

### Set up a relay over HTTPS

1. On the sending instance, create a tag collection that holds the tags to share, as described in [Collections](../../Tags/Collections/index.md).
2. On the receiving instance, add a **Tag Relay Receiver** and set **Protocol** to **HTTPS**.
3. Set a unique **Receiver tag path prefix**, for example `Fleet`.
4. On the receiving instance, create a service account with a role that holds the **Receive external tags** permission, as described in [Service accounts](../../Administration/Users_and_Access/Service_Accounts.md).
   On the **User Actions** tab of the account, select **Generate Token**, and copy the token from the **Service account token** dialog.
5. On the sending instance, add a **Tag Relay Sender** and set **Protocol** to **HTTPS**.
6. In **Collections**, select the collection from step 1.
7. Optional: set a **Sender tag path prefix**, for example `Vehicle12`.
   With the receiver prefix from step 3, the tags then appear at `Fleet/Vehicle12/...`.
8. Enter the receiver's address in **Remote base URL** and the token in **Bearer token**.
9. If **Auto connect** is off, select **Start Sender**.
   The sender shows **On**.

Wait for one **Snapshot / change interval (seconds)**, then open Tag Explorer.
The tags appear under the receiver's prefix.

### Set up a relay over MQTT

1. On the sending instance, create a tag collection that holds the tags to share, as described in [Collections](../../Tags/Collections/index.md).
2. On the receiving instance, add a **Tag Relay Receiver** and set **Protocol** to **MQTT**.
3. Set a unique **Receiver tag path prefix**, for example `Fleet`.
4. Enter the **MQTT broker URL** and the **MQTT subscribe topic**.
5. On the sending instance, add a **Tag Relay Sender** and set **Protocol** to **MQTT**.
6. In **Collections**, select the collection from step 1.
7. Optional: set a **Sender tag path prefix**, for example `Vehicle12`.
   With the receiver prefix from step 3, the tags then appear at `Fleet/Vehicle12/...`.
8. Enter the **MQTT broker URL** and the **MQTT snapshot topic**.
   The snapshot topic must match the receiver's subscribe topic.
9. If **Auto connect** is off, select **Start Sender**.
   The sender shows **On**.

Wait for one **Snapshot / change interval (seconds)**, then open Tag Explorer.
The tags appear under the receiver's prefix.

If the tags do not appear, refer to the troubleshooting sections on the [sender](Tag_Relay_Sender.md#troubleshooting) and [receiver](Tag_Relay_Receiver.md#troubleshooting) pages.
