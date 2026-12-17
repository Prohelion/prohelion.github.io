---
title: Email and Slack rule actions
description: Configure the Email Rule Action and Slack Rule Action settings, including the SMTP server, recipients, Slack webhook URL, and the formatted message.
type: reference
owner: Documentation
last_reviewed: 2026-10-15
---

# Email and Slack rule actions

The Email and Slack actions send a notification each time a [tag rule](../index.md) transitions.
Both need the **Tag Rule Actions** licensed feature, as described in [Rule actions](index.md).
To add one to a profile so that a rule can select it, refer to [Making an action available](index.md#making-an-action-available).

## Email action settings

The **Email Rule Action** sends a message over Simple Mail Transfer Protocol (SMTP) each time a rule transitions.
The action sends the email formatted, with a plain-text copy for mail programs that do not show formatting.

| Setting | Type | Default | Purpose |
|---|------|---|---|
| **SMTP host** | Text | `localhost` | The mail server host name. Required. |
| **SMTP port** | Whole number | 587 | The mail server port, from 1 to 65535. |
| **Use SSL** | On or off | On | Enables Transport Layer Security (TLS) for the SMTP connection. |
| **Username** / **Password** | Text and Secret | None | Optional SMTP credentials, for a server that needs a sign-in. If you enter a username, you must also enter the password. Profinity stores the password encrypted. |
| **From address** | Text | `alerts@localhost` | The sender address. Required. |
| **To addresses** | Text | Empty | One or more recipient addresses separated by commas or semicolons. Required. |
| **Subject** | Text | None | Optional subject line, which may use the [tokens](index.md#messages-and-tokens). When empty, the subject is `Profinity rule: {RuleId} ({Transition})`. |
| **Message** | Formatted text | `{RuleMessage}` | The email body, written in the [formatting editor](index.md#messages-and-tokens). `{RuleMessage}` is the rule's own alert message. Delete it to send only your own text, or leave the field empty to send an empty body. |

## Slack action settings

The **Slack Rule Action** posts a message to a Slack channel through an incoming webhook.
The webhook decides which channel receives the message, so the action has no channel setting. To post to a different channel, create a webhook for that channel in Slack and use its URL.
Each Slack action can target a different workspace.
Slack shows the formatting of the **Message** in its own style.

| Setting | Type | Default | Purpose |
|---|------|---|---|
| **Webhook URL** | Secret | Empty | The Slack incoming webhook URL. Required, and must be an absolute URL. Profinity stores it encrypted. |
| **Title** | Text | None | Optional title, shown in bold above the message, which may use the [tokens](index.md#messages-and-tokens). When empty, the title is `Profinity: {RuleId}`. |
| **Message** | Formatted text | `{RuleMessage}` | The message, written in the [formatting editor](index.md#messages-and-tokens). `{RuleMessage}` is the rule's own alert message. Delete it to send only your own text, or leave the field empty to send the title alone. |

For the Webhook and Message Queuing Telemetry Transport (MQTT) actions, refer to [Webhook and MQTT rule actions](Webhook_and_MQTT_Rule_Actions.md).
