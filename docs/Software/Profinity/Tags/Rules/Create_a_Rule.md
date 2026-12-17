---
title: Create a rule
description: Create a threshold rule in the rules visual editor that raises a Warning and then a Fatal alert as the maximum cell temperature of a battery rises.
type: task
owner: Documentation
last_reviewed: 2026-10-20
---

# Create a rule

This procedure creates a threshold rule that raises a Warning alert when the maximum cell temperature goes above 33 °C and a Fatal alert above 35 °C.
It uses the Example Profile and the example CAN log from the [Quick start guide](../../Getting_Started/Quick_Start.md), so the tag it watches has live data.
Opening the rules editor needs the **View tag rules** permission.
Saving needs **Modify tag rules**, as listed under [Rule settings](Rule_Settings.md#permissions).

1. In the side menu, select **RULES & ACTIONS** under **TAG UTILITIES**. The **Editing Rules & Actions** editor opens.
2. In the **Rule Set** list, select the profile's rule set.
3. Select **+ RULE**. The editor adds a new rule to the selected group, or to the rule set when no group is selected. Its settings open in the inspector.
4. Set **Display name** to `Max cell temperature`. The editor generates the **Rule id** itself, such as `Rule1`, and the field is read-only.
5. In **Item Scope**, enter `/Prohelion BMU/DBC/MinMaxCellTemp/MaxCellTemp`. The leading `/` starts the path at the root of the tag tree, so the rule watches that tag whatever scope the rule set has.
6. Set **Rule type** to **Threshold rule**, and leave **Expression** as `tag.HasValue`.
7. Choosing **Threshold rule** adds the first step, at the **Warning** level, below **Item Scope** and **Collection**, and opens it. Set the step as follows:
    1. Set **Operator** to `>` and **Value** to `33`.
    2. Set **Clear value (deadband)** to `32.5`.
    3. Leave **Level** as **Warning**, and set **Enter message** to `Max cell temperature above 33 C`.
8. Select **+ ADD STEP** below the first step, and set the second step:
    1. Set **Operator** to `>` and **Value** to `35`.
    2. Set **Clear value (deadband)** to `34.5`.
    3. Set **Level** to **Fatal**, and set **Enter message** to `Max cell temperature above 35 C`.
9. Optional: Set **Dwell seconds** to `10`. The temperature then has to stay above a limit for 10 seconds before the rule raises the alert.
10. Select **SAVE**. The editor shows "Rules saved". A failed save shows "Save failed:" followed by the validation error.

Each step opens in the inspector with its own operator, values, level, messages, and actions, and **+ ADD STEP** sits below the last step.

<figure markdown>
![The Editing Rules & Actions editor with the Max cell temperature rule selected, and the inspector showing its Item Scope, Rule type set to Threshold rule, and the first step open with Operator set to greater than, Value 33, Clear value (deadband) 32.5 and Level Warning, above a + ADD STEP button.](../../images/rule-threshold-steps.png)
<figcaption>First threshold step of the rule in the inspector</figcaption>
</figure>

A short clip shows steps 1 to 7, ending once the first threshold step has its values.

<figure markdown>
<video controls muted preload="metadata" width="100%">
  <source src="../../video/create-a-rule.mp4" type="video/mp4">
  Your browser does not support the video tag. The steps are written out above.
</video>
<figcaption>Creating the Max cell temperature threshold rule</figcaption>
</figure>

??? note "Transcript"
    Create a threshold rule

    1. Select RULES & ACTIONS under TAG UTILITIES.
    2. In the Rule Set list, select Profile.
    3. Select + RULE.
    4. Set Display name to Max cell temperature.
    5. In Item Scope, enter /Prohelion BMU/DBC/MinMaxCellTemp/MaxCellTemp.
    6. Set Rule type to Threshold rule.
    7. Set Operator to > and Value to 33.
    8. Set Clear value (deadband) to 32.5.
    9. Leave Level as Warning. The first step is done.

To check the rule, [replay the example CAN log](../../Getting_Started/Quick_Start.md#step-3-replay-the-example-can-log).
The maximum cell temperature in the log rises from about 32.6 °C to 35.6 °C over its 44 minutes.
A Warning alert for **Max cell temperature** appears in the [Alerts Log](../Alerts.md) after about 4 minutes of replay, and the Fatal alert appears after about 36 minutes.
To reach the Fatal alert sooner, move the playback to a later position in the log.

An alert clears when the temperature falls below its clear value, which the example log does not do.
[Complete rules.yaml example](Rules_YAML_Example.md) shows a full rules file that uses most of the settings.

A new rule records its alert and runs only the actions it inherits from its rule set and groups, until you attach actions to it.
Refer to [Rule actions](Actions/index.md) for how to attach them.

You can also start a rule from a collection.
In the collections editor, right-click the collection and choose **Create rule from collection…** to use the collection as the rule's scope.
Refer to [Create a collection](../Collections/Create_a_Collection.md) for the collections editor.
