---
title: MQTT Publisher
description: "Publish profile tag collections to MQTT brokers in JSON or Sparkplug B format on interval or change."
type: component
owner: Documentation
last_reviewed: 2026-11-22
---

# MQTT Publisher

The **MQTT Publisher** sends the current values of one or more profile [tag collections](../../Tags/Collections/index.md) to a Message Queuing Telemetry Transport (MQTT) broker.
It publishes either on a fixed interval or whenever a member tag's value changes.
Any system subscribed to the broker receives the data as the publisher sends it.

A publisher pushes to a subscriber that is listening now, whereas a [logger](../Loggers/index.md) writes to a file or database for later retrieval.
To bring data from an external source into Profinity instead, use the [MQTT Subscriber](MQTT_Subscriber.md).

<figure markdown>
```mermaid
flowchart LR
    subgraph Publishing["Publishing instance"]
        Tags --> Collections["Tag collections"] --> Publisher["MQTT Publisher"]
    end
    subgraph Server["MQTT server"]
        Broker["MQTT broker"]
    end
    subgraph Receiving["Receiving instance"]
        Subscriber["Subscriber"]
    end
    Publisher --> Broker --> Subscriber
```
<figcaption>The MQTT Publisher in the publishing instance sends tag collections to the broker on an MQTT server, on an interval or when a value changes, and the broker delivers them to every subscriber in the receiving instance</figcaption>
</figure>

!!! info "Licence required"
    The MQTT Publisher requires the **Data Relay** licensed feature. Refer to [Licensing](../../Licensing.md) for the editions that include it.

## Quick start

Profinity does not run a broker, so you need one first: a self-hosted MQTT broker or a managed cloud MQTT service.
These steps publish one collection as JSON.

1. Add an **MQTT Publisher** to your profile from the **Publishers & Subscribers** category.
2. Enter the broker address in **Server URL**, for example `mqtt://broker.example.com:1883`.
3. Enter a **Device ID** that no other client on the broker uses.
4. Leave **Payload** as **JSON** and enter a **Destination topic**, for example `profinity/site1/tags`.
5. Under **Collections**, add a collection and choose it by name.
6. Save the settings.

The publisher needs at least one selected collection, and every selected collection must exist in the profile, before it can start.
With **Auto connect** on, which is the default, it starts when the profile loads, and its status shows **On** while it is running.
To check that it works, subscribe to the topic on your broker.
The data arrives in the form shown in [Payload formats](#payload-formats).

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Connection settings**, **Sparkplug**, and **Logger settings** groups.
The capture has **Payload** set to **JSON**, so the **Sparkplug** group is hidden, and it holds example connection values and a selected collection.

<figure markdown>
![The MQTT Publisher settings dialog on its Settings tab with the JSON payload chosen, showing the Component identifier, Connection settings, and Logger settings groups, with the password masked](../../images/mqtt-publisher-settings.png)
<figcaption>MQTT Publisher settings with the JSON payload</figcaption>
</figure>

### Connection settings

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Server URL** | **Connection settings** | Text | None | The broker's connection URL, for example `mqtt://broker.example.com:1883`. Use `mqtt` for a plain connection and `mqtts` for a connection that uses Transport Layer Security (TLS). Required. |
| **Trust all server certificates** | **Connection settings** | On or off | Off | Disables Transport Layer Security (TLS) server certificate validation for this connection. Enable only when connecting to a trusted broker using a self-signed certificate. |
| **Username** / **Password** | **Connection settings** | Text and Secret | None | Credentials for broker authentication, when the broker requires them. Profinity stores the password encrypted. Leave it empty for username-only authentication. |
| **Device ID** | **Connection settings** | Text | None | The MQTT client ID this publisher connects with. It must be unique among the clients connected to the broker. It is also used as the **Edge node ID** when that field is empty. Required. |
| **Payload** | **Connection settings** | Choice | **JSON** | **JSON** or **Sparkplug B**, an MQTT payload format for industrial data. Defaults to **JSON**. Refer to [Payload formats](#payload-formats). |
| **Destination topic** | **Connection settings** | Text | None | The topic the publisher sends the flat JSON payload to, for example `profinity/site1/tags`. Shown only when **Payload** is **JSON**. A save without it fails with "You must provide a destination topic." |

The URL sets the connection:

- Use `mqtts://` to enable TLS, and `mqtt://` for an unencrypted connection.
- The port comes from the URL. When the URL has no port, the publisher uses 1883 for `mqtt://` and 8883 for `mqtts://`.

### Sparkplug group

The **Sparkplug** group appears only when **Payload** is **Sparkplug B**.

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Group ID** | **Sparkplug** | Text | None | The Sparkplug group ID used in the topic path. A save without it fails with "You must provide a Sparkplug Group ID." Required. |
| **Edge node ID** | **Sparkplug** | Text | Empty | The Sparkplug edge node ID. Defaults to **Device ID** when left empty. |

### Logger settings

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Logging mode** | **Logger settings** | Choice | **Snapshot** | What the publisher sends on each interval. Refer to [Logging modes](../Logging_Modes.md) for the three modes and what each publishes. |
| **Update interval (seconds)** | **Logger settings** | Time | 10 | From 1 to 86400 seconds. Refer to [Logging modes](../Logging_Modes.md) for how each mode uses it. |
| **Collections** | **Logger settings** | Choice | None | The tag collections to publish. Add one or more, and choose each by name in the **Collection** field. An empty entry fails validation with "You must select a collection." |
| **Auto connect** | **Logger settings** | On or off | On | Starts the publisher when the profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |

## Payload formats

**JSON** publishes a flat object of tag key to value, with no timestamp, quality, or metadata alongside it.
Each key is the tag path with every character other than a letter or digit replaced by an underscore, so `Vehicles/Car1/Speed` becomes the key `Vehicles_Car1_Speed`:

```json
{
  "Vehicles_Car1_Speed": 87.4,
  "Vehicles_Car1_Gear": "Drive",
  "Vehicles_Car1_WheelSpeeds": [87.1, 87.3, 87.2, 87.4]
}
```

A number is a JSON number, and true or false is a JSON boolean.
Text, a date and an identifier are JSON strings, and a list is a JSON list.
A Good tag with a value is included.
The payload has no place for quality, so a Stale, Unavailable or Bad tag is left out of it.
A number that is not finite is left out too, and the log names the tag once.
For what every destination holds for each kind of tag, refer to [What each destination holds for a tag](../Logging_Modes.md#what-each-destination-holds-for-a-tag).

**Sparkplug B** follows the [Sparkplug](https://sparkplug.eclipse.org/) convention for MQTT topics and payloads, which industrial platforms use.
The publisher appears to a Sparkplug-aware platform as an edge node, identified by the **Group ID** and **Edge node ID**.
It announces itself when it connects, and announces itself again when the platform asks.
Each tag is published with the Sparkplug datatype that matches its value.
Whole numbers use Int8 to Int64 or UInt8 to UInt64 by size, decimals use Float or Double, true or false uses Boolean, and a date uses DateTime.
An identifier uses Uuid, and text and lists use String, with a list sent as JSON text.
A tag that is new, or whose kind of value changes, is announced again before its data, because Sparkplug fixes a metric's datatype when it is announced.
Sparkplug B is available on the MQTT Publisher only, not on the [Webhook Publisher](Webhook_Publisher.md).

## Example

This example is for illustration.
It publishes a snapshot of one tag collection every 10 seconds, as flat JSON, to a broker that needs no sign-in.
Select **ADD COMPONENT**, then select **MQTT Publisher** in the **Publishers & Subscribers** group, and enter these values.

- **Server URL**: `mqtt://BROKER_HOST:1883`
- **Device ID**: `pump-station-1`
- **Payload**: **JSON**
- **Destination topic**: `profinity/pump-station/tags`
- **Logging mode**: **Snapshot**
- **Update interval (seconds)**: `10`
- **Collections**: one collection from the profile

Replace `BROKER_HOST` with the address of your broker.
The **Device ID** is the client ID the broker sees, so give each publisher its own.

## Troubleshooting

The MQTT Publisher shows **On** while it is running, **Off** when it is stopped, and **Error** when it is running but cannot reach the broker, which includes a failed publish.
The status returns to **On** after the next successful publish.

While the broker is down or rejects the login, the publisher stays in **Error** and reconnects by itself, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md).

Check the [Logs](../../Administration/Logs_Config.md) for the underlying message first.

| What you see | Cause | What to do |
|---|---|---|
| The status stays **Off** after the profile loads. | No collection is selected, or a selected collection does not exist in the profile. | Select at least one existing collection under **Collections**. |
| A save fails with "You must provide a destination topic." | **Payload** is **JSON** and **Destination topic** is empty. | Enter a **Destination topic**. |
| The status shows **Error**. | The **Server URL** scheme or port does not match the broker. | Correct the scheme and port. |
| The status shows **Error**. | The broker rejects the **Username** and **Password**. | Correct the credentials. Restarting is optional. |
| The status shows **Error**. | Another client on the broker uses the same **Device ID**. | Enter a **Device ID** that no other client uses. |
| The status shows **Error** on an `mqtts` connection. | The broker has a self-signed certificate. | Turn on **Trust all server certificates**. |

To publish to a plain HTTP receiver, use the [Webhook Publisher](Webhook_Publisher.md).
[Rule actions](../../Tags/Rules/Actions/index.md) can also send a one-off MQTT message or webhook, and need the **Tag Rule Actions** licensed feature.
