---
title: Webhook Publisher
description: "Push profile tag collections to an HTTP or HTTPS endpoint with a POST and a JSON payload, on an interval or when a value changes."
type: component
owner: Documentation
last_reviewed: 2026-11-22
---

# Webhook Publisher

The **Webhook Publisher** pushes the current values of one or more profile [tag collections](../../Tags/Collections/index.md) to an HTTP or HTTPS address with an HTTP POST.
It publishes on a fixed interval, whenever a member tag's value changes, or every sample.
The **Logging mode** setting chooses between **Snapshot**, **On change** and **Everything**, in the same way as on the [MQTT Publisher](MQTT_Publisher.md) and as described in [Logging modes](../Logging_Modes.md).
Use it when the consumer is an ordinary web service rather than a Message Queuing Telemetry Transport (MQTT) broker.

A publisher pushes to a receiver that is listening now, whereas a [logger](../Loggers/index.md) writes to a file or database for later retrieval.

<figure markdown>
```mermaid
flowchart LR
    Tags --> Collections["Tag collections"] --> Publisher["Webhook Publisher"] --> Endpoint["HTTP endpoint"]
```
<figcaption>The Webhook Publisher sends tag collections to an HTTP or HTTPS endpoint with a POST, on an interval or when a value changes</figcaption>
</figure>

!!! info "Licence required"
    The Webhook Publisher requires the **Data Relay** licensed feature. Refer to [Licensing](../../Licensing.md) for the editions that include it.

## Quick start {#adding-a-webhook-publisher}

These steps publish one collection to a web service with no authentication.

1. Add a **Webhook Publisher** to your profile from the **Publishers & Subscribers** category.
2. Enter the address of the receiver in **Destination URL**.
3. Under **Collections**, add a collection and choose it by name.
4. Select **ADD COMPONENT** to add the publisher.

The publisher needs at least one selected collection, and every selected collection must exist in the profile, before it can start.
With **Auto connect** on, which is the default, it starts when the profile loads, and its status shows **On**.

The publisher does not test the receiver when it starts, so **On** shows only that it is running.
The status changes to **Error** if a delivery fails.
To check that it works, look for the POST at your receiver.

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Connection settings** and **Logger settings** groups.
The capture holds an example **Destination URL**, masked because it is a secret, and a selected collection.

<figure markdown>
![The Webhook Publisher settings dialog on its Settings tab, with the Component identifier, Connection settings, and Logger settings groups, the Destination URL masked, and Authentication set to None](../../images/webhook-publisher-settings.png)
<figcaption>Webhook Publisher settings</figcaption>
</figure>

### Connection settings

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Destination URL** | **Connection settings** | Secret | Empty | The HTTP or HTTPS address the publisher POSTs to on each publish. Profinity stores it encrypted and masks it on screen, because webhook URLs often embed an access token. A save without it fails with "You must provide a webhook destination URL." Required. |
| **Authentication** | **Connection settings** | Choice | **None** | **None**, **Bearer token**, **API key header** or **Basic auth**. Defaults to **None**. Refer to [Authentication](#authentication). |

### Logger settings {#logger-settings}

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Logging mode** | **Logger settings** | Choice | **Snapshot** | What the publisher sends. **Snapshot** sends every member on each interval, and **On change** sends only the members whose values changed since the previous interval. Refer to [Logging modes](../Logging_Modes.md) for the three modes and what each publishes. |
| **Update interval (seconds)** | **Logger settings** | Time | 10 | From 1 to 86400 seconds. Refer to [Logging modes](../Logging_Modes.md) for how each mode uses it. |
| **Collections** | **Logger settings** | Choice | None | The tag collections to publish. Add one or more, and choose each by name in the **Collection** field. An empty entry fails validation with "You must select a collection." |
| **Auto connect** | **Logger settings** | On or off | On | Starts the publisher when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |

## Authentication

The Webhook Publisher adds the selected credential as a header on every request.
Selecting a mode shows its credential fields, and the mode requires each of them.

| Mode | Fields | Behaviour |
|---|---|---|
| **None** | None | Adds no authentication header. |
| **Bearer token** | **Bearer token** | Adds `Authorization: Bearer <token>`. |
| **API key header** | **API key header name**, **API key header value** | Adds a header with the configured name and value, for example `X-Api-Key: <value>`. |
| **Basic auth** | **Basic auth username**, **Basic auth password** | Adds `Authorization: Basic <base64(username:password)>`. |

Whichever mode you choose, Profinity stores the credential encrypted and masks it on screen.

!!! warning "Destination addresses are not restricted"
    Anyone who can edit the profile can point a Webhook Publisher at any address the Profinity server can reach, including internal services. Restrict profile editing accordingly.

## Payload format

Each publish sends one POST containing a JSON array of the samples in that batch, never one POST per sample.
Each entry has the `fullTagId`, `utcTimestamp`, `quality` and `value` fields that [reading a tag sample through the API](../../Integrating_to_Profinity/APIs/Read_Tag_Data.md) returns.
The `reason`, `message` and `metadata` fields of that response are not sent.

```json
[
  {
    "fullTagId": "Vehicles/Car1/Speed",
    "utcTimestamp": "2026-09-24T04:12:03Z",
    "quality": "Good",
    "value": 87.4
  }
]
```

Each entry reports the quality the tag had when the sample was taken.
A Stale entry carries its last `value`, and an entry for a tag that is Unavailable or Bad has `quality` and no `value`.
The `value` is a JSON number, true or false, a string, or a list, the same form as in the [MQTT Publisher](MQTT_Publisher.md#payload-formats) JSON payload.
A Good or Stale tag whose number is not finite is left out, and the log names the tag once.
For what every destination holds for each kind of tag, refer to [What each destination holds for a tag](../Logging_Modes.md#what-each-destination-holds-for-a-tag).

## Delivery health

The publisher makes up to three attempts in total when the destination does any of these:

- Returns a status other than a success code.
- Cannot be reached.
- Takes longer than 10 seconds to respond.

It waits 1 second before the second attempt and 2 seconds before the third.
The attempt count, timeout and waits cannot be changed in Profinity 2.3.
If all three attempts fail, the publisher stops retrying the batch and reports **Error** until a later publish succeeds.

The publisher shows **On** while it is running, **Off** when it is stopped, and **Error** when it is running but a delivery fails.
It also exposes two tags under its own component, `LastDeliverySuccess` and `LastDeliveryError`, for a dashboard or rule:

| Tag | Meaning |
|---|---|
| `LastDeliverySuccess` | `true` when the most recent delivery succeeded, and `false` otherwise. |
| `LastDeliveryError` | Empty when healthy. After a failed delivery it reads "Webhook delivery failed - see log for details." |

## Example

This example is for illustration.
It posts only the values that changed, to a web service that checks a bearer token.
Select **ADD COMPONENT**, then select **Webhook Publisher** in the **Publishers & Subscribers** group, and enter these values.

- **Destination URL**: `https://RECEIVER_HOST/profinity/tags`
- **Authentication**: **Bearer token**, with the token in **Bearer token**
- **Logging mode**: **On change**
- **Update interval (seconds)**: `10`
- **Collections**: one collection from the profile

Replace `RECEIVER_HOST` with the address of your receiver, and use the token that the receiver gives you.

## Troubleshooting

Check the [Logs](../../Administration/Logs_Config.md) for the underlying message first.

| What you see | Cause | What to do |
|---|---|---|
| The status stays **Off** after the profile loads. | No collection is selected, or a selected collection does not exist in the profile. | Select at least one existing collection under **Collections**. |
| The status shows **Error**. | The **Destination URL** is not correct. | Correct the **Destination URL**. |
| The status shows **Error**, and the log shows `sending failed (Webhook delivery to '<url>' failed after 3 attempt(s).)` with no status code. | The receiver does not accept the selected **Authentication**. | Correct the credential for the selected mode. |
| The status shows **Error**. | The receiver does not return a success status. | Make the receiver return a success status for the POST. |
| The status shows **Error** for an HTTPS destination. | The receiver presents a certificate that the Profinity server does not trust. | Use a certificate that the Profinity server trusts. The Webhook Publisher always validates certificates. |

Use the [MQTT Publisher](MQTT_Publisher.md) to publish to a broker, or the [MQTT Subscriber](MQTT_Subscriber.md) to bring external data in.
A [rule action](../../Tags/Rules/Actions/index.md) can also send a one-off webhook or MQTT message, and needs the **Tag Rule Actions** licensed feature.
