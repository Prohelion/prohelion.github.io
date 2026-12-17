---
title: Rule actions
description: "Choose actions for a tag rule, add Email, Slack, Webhook, MQTT, and script actions, and format action messages with tokens."
type: reference
owner: Documentation
last_reviewed: 2026-11-10
---

# Rule actions

A [tag rule](../index.md) watches the tags in its scope and, when its condition changes, records an alert and runs the actions attached to it.
With **On update** on, it also runs those actions when the value changes while the alert stays true.
Profinity 2.3 has two built-in actions, **Profinity Log** and **None**.
It also offers the Email, Slack, Webhook, and Message Queuing Telemetry Transport (MQTT) actions as components, and the CSharp, Python, and Lua [Rule Action Script](../../../Developing_with_Profinity/Scripting/Script_Types/Rule_Scripts.md) components.

Every action receives the list of tags in the rule's scope that are currently evaluating true.
A script receives this list as `TriggeredTags`, and the Webhook and MQTT JSON message carries it as `triggeringTags`.

!!! info "Licence required"
    Rules, the [Alerts Log](../../Alerts.md), and the built-in actions **Profinity Log** and **None** work on every edition.
    The Email, Slack, Webhook, and MQTT actions need the **Tag Rule Actions** licensed feature, included in the **Server** and **Enterprise** editions.
    A Rule Action Script needs both **Tag Rule Actions** and **Scripting**. The **Desktop**, **Server**, and **Enterprise** editions include **Scripting**, so only the **Server** and **Enterprise** editions have both.

    Without **Tag Rule Actions** the rule still evaluates and the alert is still recorded.
    Only the licensed actions are skipped.
    Refer to [Licensing](../../../Licensing.md) for what each edition includes.

<figure markdown>
```mermaid
flowchart LR
    Rule["Rule fires"] --> Context["Context: the in-scope tags that are true"]
    Context --> Log["Profinity Log"]
    Context --> None["None"]
    Context --> Msg["Email, Slack, Webhook, or MQTT"]
    Context --> Script["Rule Action Script"]
```
<figcaption>A rule firing passes the in-scope tags that are currently true to each action attached to it</figcaption>
</figure>

## Action picker

When you edit a rule in the visual editor, you choose actions from the action picker.
The picker lists:

- **Profinity Log**, which writes a message to the Profinity log at the action's `level` and otherwise the rule's level.
- **None**, which records the alert in the Alerts Log only and rejects `message`, `level`, and `tagId`.
- Every Email, Slack, Webhook, and MQTT action that you have added to the profile, listed by the name of its component.
- Every **CSharp Rule Action Script**, **Python Rule Action Script**, or **Lua Rule Action Script** component, as described in [Rule scripts](../../../Developing_with_Profinity/Scripting/Script_Types/Rule_Scripts.md).
- Every **AI Technician** in the profile, listed by the name of its component, which starts a review each time the action runs, as described in [Investigate alerts with an AI Technician](../../../Profinity_AI/AI_Technicians/Investigate_Alerts_with_an_AI_Technician.md).

In YAML, write the two built-in actions as `ProfinityLog` and `None`.

### Making an action available

An Email, Slack, Webhook, MQTT, or Rule Action Script action appears in the picker once it exists as a component.
To add one:

1. [Add a new component](../../../How_To_Guides/Add_Component_to_Profile.md) from the **Rule Actions** group.
2. Choose **Email Rule Action**, **Slack Rule Action**, **Webhook Rule Action**, **MQTT Rule Action**, or one of **CSharp Rule Action Script**, **Python Rule Action Script**, and **Lua Rule Action Script**.
3. Give the component a name.
4. Fill in its settings.

A rule can then select the action from the picker.
The component's name becomes the action id in the picker and in `rules.yaml`.
For a component named `OpsSlack`, write `action: OpsSlack`. Renaming a component at the root of the Tag tree also updates the rule actions that name it. For a component under a Tag tree path, update each rule that names it by hand.

More than one component of the same type, for example one Slack action per channel, can exist side by side.
[Email and Slack rule actions](Email_and_Slack_Rule_Actions.md) and [Webhook and MQTT rule actions](Webhook_and_MQTT_Rule_Actions.md) describe the settings of each action.

## Actions inherited down the rule tree

Actions written on the file or on a group are parent actions, and each one needs a `triggerLevel`.
A parent action runs for every rule beneath it whose alert level is at or above the `triggerLevel`.
The level comes from the rule or, for a threshold rule, from the step that fired.

In [Complete rules.yaml example](../Rules_YAML_Example.md), a Warning on `pack_temperature` runs only **Profinity Log**.
An Error on any rule runs **Profinity Log** and `OpsSlack` from the profile, unless the rule disables Profinity Log, as `cell_over_voltage` does. The Fatal step also runs `OpsEmail` from the group.
Actions written on a rule or on a threshold step are local.
They take no `triggerLevel` and always run when that rule or step fires.

The `clearActions` lists work the same way when the alert clears.
You can switch off each side for one rule with `disableActions` and `disableClearActions`.
These list an inherited action as the id of its parent, a slash, and its name, as in `profile/ProfinityLog`.

For a rules file that belongs to a component, the parent id is the component name instead of `profile`.
For a group it is the group `id`.

Each parent can list a given action name only once.
A rule with `thresholds` cannot also have rule-level `actions` or `clearActions`, so its actions go on the steps.

An action entry may be a bare name or an object. An object takes `action`, and optionally `message`, `level`, `tagId`, and `value`. A parent action also takes `triggerLevel`, and a Rule Action Script action takes `parameters`.

- `message` replaces the text sent for this rule.
- `level` sets the level that **Profinity Log** writes at.

The `tagId` and `value` fields substitute a different tag path and value for those reported to the action.

A Rule Action Script action may also carry optional `parameters`: a map of names to values that the script reads from the alert context.
Each value is either a literal (`string`, `number`, or `boolean`) or a tag variable written as `tag: <path>`, where the path is a full path from the root of the tag tree.
When the rule fires, string literals expand the [message tokens](#messages-and-tokens), and each tag variable becomes that tag's current value.
A missing tag yields no value for that name; the script still runs.

The script author chooses the parameter names.
**Profinity Log**, **None**, Email, Slack, Webhook, and MQTT reject `parameters`.

```yaml
actions:
  - action: PackTempScript
    message: "Pack {TagId} is {Value}"
    parameters:
      setpoint: 45
      unit: C
      source:
        tag: Vehicles/Car1/Battery/PackTemperature
```

An action that is missing, or is a different kind of component, is reported as `references unknown component` when the rule is saved in the rule editor, and when the rules file loads.
The other rules in the file still load, and the rule that names it stays skipped until the name is corrected.

## `TriggeredTags`

Every rule action receives the same firing context, which includes `TriggeredTags`, the list of tags in the rule's scope that are currently evaluating true.
A script uses it to log, branch, or pass values on.
The Webhook and MQTT actions send the same list as the `triggeringTags` array of their JSON message, described in [Webhook and MQTT rule actions](Webhook_and_MQTT_Rule_Actions.md).
The script version of the context is described in [Rule scripts](../../../Developing_with_Profinity/Scripting/Script_Types/Rule_Scripts.md).

## Messages and tokens

A rule's **Description**, the **Enter message** and **Clear message** of a threshold step, the **Message** of an action, and the **Message** of the Email and Slack actions are written in a formatting editor.
Its toolbar applies bold, italics, strikethrough, code, links, lists, headings, and quotes, and **Markdown source** shows the text as Markdown to edit directly.
**Insert token** adds a token where the cursor is, and the token is kept as one piece, so formatting never splits it.

Each place a message goes shows it in the form that place supports:

- An email is sent formatted, with a plain-text copy for mail programs that do not show formatting.
- Slack shows the same formatting in its own style.
- The detail dialog of the [Alerts Log](../../Alerts.md) shows the message formatted, and the alert lists and tooltips show it as plain text.
- The **Profinity Log** action and the Webhook and MQTT actions send plain text.

A value that a token puts into a message reads exactly as the device reported it.
A tag value of `*A*` or `https://example.com` appears as that text, never as italics or a link.

The message of an action and the subject, title, and message of the Email and Slack actions can include these tokens.
Profinity replaces them when the action fires.

- `{RuleId}`, `{TagId}`, `{Transition}`, `{Quality}`, `{MetaType}`, `{RuleLevel}`, and `{TriggeredTagCount}`.
- `{Value}` and `{TagValue}`, which both give the value reported to the action, normally that of the tag that caused the transition.
- `{TriggeredTagIds}`, which is a comma-separated list.
- `{ThresholdLevel}` and `{ThresholdMessage}`, which are filled only for threshold rules.
- `{RuleMessage}`, which is the rule's own alert message. It is available only in the **Message** setting of the Email and Slack actions.
- `{alias}` for each related-tag alias on the rule, such as `{coolantTemperature}`, as described under [Related tags](../Rule_Settings.md#related-tags).
  A name that is not an alias on this rule and not one of the tokens above is left as written.

Control characters in substituted values are removed so that a device value cannot split a notification across lines.
Each substituted value is trimmed to 4000 characters.

## Permissions

Actions are attached to rules, so the permissions that apply are those on the [Rule settings](../Rule_Settings.md#permissions) page.

For the rest of the tag layer, refer to [Tag layer](../../index.md), [Tag expressions](../../Selecting_Tags/Tag_Expressions.md), [Tag collections](../../Collections/index.md), and [Derived tags](../../Derived_Tags/index.md).
