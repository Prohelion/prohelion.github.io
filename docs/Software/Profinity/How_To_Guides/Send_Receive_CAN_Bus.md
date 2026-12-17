---
title: How to send and receive CAN bus messages
description: "Use the Profinity CAN tools to view traffic on the bus, send a CAN packet once, and schedule packets to send at an interval."
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# How to send and receive CAN bus messages

Send and receive CAN bus messages using Profinity's built-in CAN tools.
Receiving shows the traffic on the bus, and sending transmits a packet once or on a schedule.
The [Send / receive CAN bus messages](../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md) page is the full CAN utilities reference.

Before you start, you need:

- Profinity running, with an active [profile](../Getting_Started/Profiles.md) that has the adapter configured.
- A [CAN bus adapter](../Components/CAN_Bus_Protocols/CAN_Bus_Adapters/index.md) connected and active.
  To set one up, refer to [How to connect to CAN bus](./Connect_to_CAN_Bus.md).
- A [role](../Administration/Users_and_Access/Roles_and_Permissions.md) that includes the **View CAN data** permission to receive and view CAN messages, and the **Send CAN messages** permission to send them.

## Check user permissions

On a Server or Enterprise installation:

1. Select **ADMIN** in the side menu, then **Users & Roles**.
2. Select your user account.
3. Check that one of the **Assigned roles** includes **View CAN data**, which lets the user receive and view CAN messages.
   To send messages, check that an assigned role includes **Send CAN messages**, which also includes **View CAN data**.
4. Change the roles if needed, and select **Save**.

Changing a user's roles revokes their active sessions, so the user must sign in again for the change to take effect.
A Windows desktop installation runs as a built-in user that holds every permission, so it needs no change (refer to [Licensing](../Licensing.md)).

## Receive CAN messages

Select **CAN UTILITIES** in the side menu, then **SEND & RECEIVED CAN**.
The **SEND & RECEIVED CAN** window opens, and its CAN Activity panel lists the CAN messages that Profinity receives from its connected CAN adapters, or from a replayed log.
If the badge beside the heading reads **No CAN Adapters Are Connected**, connect an adapter as described in [How to connect to CAN bus](./Connect_to_CAN_Bus.md), because sending also needs at least one connected adapter.
Select a message to see its details.
[Receive CAN packets](../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md#receive-can-packets) describes the columns, the **Spaced data** and **Heatmap** toggles, and the sort and filter options.

## Send a CAN packet

!!! warning "A sent packet can command connected hardware"
    A packet sent from Profinity goes on to the live CAN bus, and every connected device acts on it.
    A packet can start a motor controller, open a contactor, or change a device setting.
    Check what is connected to the bus, and what the packet's CAN ID and data mean, before you send it.
    Be especially careful with a scheduled packet, which keeps sending until you delete it.

You can send a packet once, or save it so that Profinity adds it to the **SAVED CAN PACKETS** list and continues to send it in the background.
To send a packet:

1. Select **Add schedule**, the **+** icon beside the **SAVED CAN PACKETS** heading at the bottom of the screen.
   The schedule editor opens.
   To start from a received packet instead, double-click it or select it in the CAN Activity panel.
   Then select **Open in schedule editor**, the **+** icon at the top of the CAN Activity panel.
2. Enter the **CAN ID** (hex or decimal).
3. Select the **Endian** byte order, which is little endian by default.
   The [schedule editor reference](../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md#schedule-editor) explains why little endian is the default.
4. Choose the **Data Format**, which is **Bytes**, **Int16**, **Int32**, **Floats**, or **Raw Data**, and enter the values.
   The raw data updates automatically as the values change.
   For example, in **Bytes** the values `0x01`, `0x02`, and `0x03` go in bytes 0 to 2.
   In **Int16**, the values `1234` and `5678` go in `Int16[0]` and `Int16[1]`, and Profinity converts them to bytes.
5. Set the **Interval [ms]** to choose how often Profinity sends the packet.
   For example, 100 ms sends it 10 times per second.
   Leave it blank, its default, to send the packet once, and the primary button reads **SEND** instead of **START**.
   The [schedule editor reference](../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md#schedule-editor) lists the values the field accepts.
6. Select **SAVE** to add the packet to the **SAVED CAN PACKETS** list.
   The packet appears in the list, and it starts sending at once if an interval is set.
7. To send a packet manually at any time, including a packet that is not on a schedule, select it in the **SAVED CAN PACKETS** list.
   Then select **SEND** in its **Actions** column, or press the **Space** key.
   Profinity sends the packet immediately.
8. Check the CAN Activity panel, where the sent message appears with an outgoing direction.
   Confirm that the CAN ID and data match your configuration.

## Manage saved packets

The **SAVED CAN PACKETS** list at the bottom of the screen shows every saved packet.
Profinity saves each packet with the profile, and restores the saved packets after you change profile or restart Profinity.
A packet with an interval starts sending when you save it, and it keeps sending after the user signs out.
Packets do not start automatically after a profile change or a restart of Profinity.
To restart a stopped packet, open it in the **SAVED CAN PACKETS** list and select **START**.

<figure markdown>
![The CAN ACTIVITY table of received traffic and, below it, the SAVED CAN PACKETS table with the Add schedule button beside its heading and a saved packet showing its CAN ID, Data, Interval, Name, Count, and Loop status, with SEND, EDIT, and DELETE buttons](../images/saved-can-packets-list.png)
<figcaption>The SAVED CAN PACKETS list below the CAN ACTIVITY table</figcaption>
</figure>

To stop a packet, select it in the **SAVED CAN PACKETS** list, then select **DELETE** or press the **Delete** key.
This removes the packet from the schedule, and Profinity does not keep a copy, so you cannot restore a deleted packet.
To use it again, create the packet again.
To change a packet, select it, then select **EDIT** or double-click it.
Change the settings, and select **SAVE**.

To avoid sending unexpected traffic to a live bus, send a packet manually before you schedule it.
Also check that the CAN ID, data format, and CAN bus bit rate match what the network expects.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| A saved packet never appears in the CAN Activity panel. | One of these common causes. (1) The adapter is disconnected, so its status indicator is not green. (2) The signed-in user lacks the **Send CAN messages** permission. (3) The CAN ID is invalid. (4) No interval is set, so the packet waits for a manual send. | Work through the causes in that order. Then select the packet and select **SEND**, to confirm that it transmits before you rely on the schedule. |
| A sent packet is missing from the CAN Activity panel. | The most common cause is a filter that hides it. The adapter may also be receiving no traffic back, or the CAN bus bit rate may differ from the network. | Clear the filters, and check that the adapter is receiving traffic. Check the bit rate in the adapter's settings, such as **Candapter BaudRate** or **PCAN BaudRate**. A Tritium bridge uses **Bit rate (kbps)** in its firmware settings. |
| The data differs from what you entered. | The most common cause is a wrong byte order or data format. | Check that the **Endian** setting matches your system. Check the conversion between bytes and integers. Review the raw data to confirm the values. |

For every option of the schedule editor, refer to [Send / receive CAN bus messages](../CAN_Utilities/Send_Receive_CAN_Bus_Messages.md).
