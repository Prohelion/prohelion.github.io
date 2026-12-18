---
title: View a dashboard at a past time
description: "Switch a dashboard from live values to values from an earlier time, and step through them, when a designated historian holds the tag history."
type: task
owner: Documentation
last_reviewed: 2026-11-04
---

# View a dashboard at a past time

Use the **VIEW AT A TIME** and **LIVE** control in the title bar of a dashboard to switch from live values to the values from an earlier time.
You can then step forward and back through them.
The control appears only on a dashboard that has a title bar, and only when the profile has a designated historian that holds history for the tags on the dashboard.
Set up the historian with [Designated historian](../Components/Historians/index.md#designated-historian), and record the history with [How to configure data logging](./Configure_Data_Logging.md).

<figure markdown>
![A dashboard title bar with the VIEW AT A TIME and LIVE control, and the time picker open beneath it showing a calendar month, the hour and minute lists with step buttons on either side, and the VIEW button](../images/view-at-a-time-picker.png)
<figcaption>The time picker opened from VIEW AT A TIME</figcaption>
</figure>

1. Select **VIEW AT A TIME** in the title bar.
   The time picker opens.
2. Select a day in the calendar.
   Days with no stored values for the tags on the dashboard are unavailable.
3. Set the time with the hour and minute lists, or with the step buttons on either side of them.
   The outer step buttons, **-1H** and **+1H**, move the time by an hour.
   The inner step buttons, **-15M** and **+15M**, move it by 15 minutes.
   Within 15 minutes of the first or last stored value, an inner button shows the time left instead, such as **-11S**, and stops there.
4. Select **VIEW**.
   The dashboard shows the values at the chosen time, and playback starts from that time.
5. Optional: Select the step back or step forward button to move through the values by the jump size.
   The jump size list runs from 15 seconds to 1 day, and its default is 15 minutes.
6. Optional: Select the play or pause button to start or stop playback.
   The speed list sets the playback speed from 1x to 3600x.
7. Select **LIVE** to return the dashboard to live values.

The check worked when the time appears in the title bar in place of **VIEW AT A TIME**, and the values change as you step through them.
Selecting **LIVE** returns the control to **LIVE**, and the values update as new values arrive.

## When past values are not available

| What you see | Cause | What to do |
|--------------|-------|------------|
| The **VIEW AT A TIME** and **LIVE** control does not appear | The profile has no designated historian, more than one, or the Historians feature is not licensed. | Refer to [Designated historian](../Components/Historians/index.md#designated-historian) and [Licensing](../Licensing.md). |
| **VIEW AT A TIME** is greyed out, or the picker shows "No stored samples for the tags on this dashboard yet." | The historian holds no values for the tags on the dashboard. | Check that data logging records the tags, as described in [How to configure data logging](./Configure_Data_Logging.md), and wait until the historian stores values. |
| A chart is empty or has gaps at the chosen time | A chart window reaches further back than the stored values. | Choose a later time, or refer to [Live and past data](../Customising_Profinity/Dashboards/Data_Binding/index.md#live-and-past-data) to see how a window fills. |

To set the window that a chart shows, refer to [Data binding](../Customising_Profinity/Dashboards/Data_Binding/index.md).
