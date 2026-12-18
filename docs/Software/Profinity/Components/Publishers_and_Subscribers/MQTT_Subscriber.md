---
title: MQTT Subscriber
description: "Subscribe to an external Sparkplug B source over MQTT and write its metrics into the profile tag tree as read-only tags."
type: component
owner: Documentation
last_reviewed: 2026-10-14
---

# MQTT Subscriber

The **MQTT Subscriber** connects to a Message Queuing Telemetry Transport (MQTT) broker, subscribes to a [Sparkplug](https://sparkplug.eclipse.org/) B namespace, and writes the incoming metrics into the profile tag tree as read-only tags.
Sparkplug B is an MQTT payload format for industrial data.
It is the inbound counterpart to the [MQTT Publisher](MQTT_Publisher.md), which only sends, and it sits in the **Publishers & Subscribers** category.

Use it to bring the data of an external Sparkplug edge node, or of a supervisory control and data acquisition (SCADA) or industrial Internet of Things (IoT) platform, into Profinity as ordinary tags.
A [dashboard](../../Customising_Profinity/Dashboards/index.md), a logger, a rule, or a script can use the tags.

<figure markdown>
```mermaid
flowchart LR
    Broker["MQTT broker"] --> Subscriber["MQTT Subscriber"] --> Tags["Read-only tags"]
```
<figcaption>The MQTT Subscriber receives Sparkplug metrics from an MQTT broker and writes them into the profile tag tree as read-only tags</figcaption>
</figure>

The MQTT Subscriber is for an external Sparkplug B source, such as a third-party edge device, gateway, or SCADA platform.
To share tags between two Profinity instances, use [Tag Relay](../Tag_Relays/index.md), which has its own snapshot format and does not use Sparkplug.

!!! info "Licence required"
    The MQTT Subscriber requires the **Data Relay** licensed feature. Refer to [Licensing](../../Licensing.md) for the editions that include it.

## Quick start {#adding-an-mqtt-subscriber}

The subscriber starts only when **Server URL**, **Topic filter**, **Host ID** and **Tag path prefix** are all set.

1. Add an **MQTT Subscriber** to your profile from the **Publishers & Subscribers** category.
2. Enter the broker address in **Server URL**, for example `mqtt://broker.example.com`.
3. Keep the default **Topic filter** `spBv1.0/#` to subscribe to the whole Sparkplug B namespace, or narrow it to one group, for example `spBv1.0/Plant1/#`.
4. Enter a **Host ID**, for example `Profinity`.
5. Enter a **Tag path prefix**, for example `External`.
6. If the broker requires a login, enter the **Username** and **Password**.
7. Save the settings.

With **Auto connect** on, which is the default, the subscriber connects when the profile loads, and its status shows **On** while it is connected.
To check that it works, wait for the edge node to publish.
The tags then appear under the **Tag path prefix**, at the paths described in [Where tags appear](#where-tags-appear).

## Settings

The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Connection settings**, **Sparkplug**, and **Tags** groups.
The capture holds example values, including a **Topic filter** narrowed to one group, and the tables give the defaults.

<figure markdown>
![The MQTT Subscriber settings dialog on its Settings tab, with the Component identifier, Connection settings, Sparkplug, and Tags groups, and the password masked](../../images/mqtt-subscriber-settings.png)
<figcaption>MQTT Subscriber settings</figcaption>
</figure>

### Connection settings

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Server URL** | **Connection settings** | Text | None | The broker's connection URL, for example `mqtt://broker.example.com` or `mqtts://broker.example.com`. Use `mqtts://` to enable Transport Layer Security (TLS). Required. |
| **Broker port** | **Connection settings** | Whole number | `1883` | The broker's port, from 1 to 65535. Defaults to `1883`. A port in the **Server URL** takes precedence. With an `mqtts://` URL that has no port, leaving this at `1883` connects on `8883`, and Profinity uses any other value as entered. |
| **Auto connect** | **Connection settings** | On or off | On | Connects to the broker when the profile loads. On by default. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |
| **Trust all server certificates** | **Connection settings** | On or off | Off | Disables TLS server certificate validation. Enable only when connecting to a trusted broker that uses a self-signed certificate. |
| **Username** / **Password** | **Connection settings** | Text and Secret | None | Credentials for broker authentication, when the broker requires them. Profinity stores the password encrypted. |
| **Client ID** | **Connection settings** | Text | Empty | The MQTT client ID. Leave blank to generate one. |

### Sparkplug group

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Topic filter** | **Sparkplug** | Text | `spBv1.0/#` | The Sparkplug topic filter to subscribe to. Defaults to `spBv1.0/#`, the whole Sparkplug B namespace. Narrow it to one group, for example `spBv1.0/Plant1/#`, to subscribe to only that group. Required. |
| **Host ID** | **Sparkplug** | Text | None | The name this subscriber announces as a Sparkplug primary host application, for example `Profinity`. It must not contain `+`, `#` or `/`. Required. |

### Tags group

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Tag path prefix** | **Tags** | Text | None | The profile subtree that the subscriber writes subscribed metrics under, for example `External`. The subscriber owns this subtree, so do not create tags beneath it from any other component or script. Refer to [Tag paths](../../Tags/Selecting_Tags/Tag_Paths.md) for the path rules. Required. |

## Example

This example is for illustration.
It subscribes to the group `Plant1` and writes its metrics under the tag path prefix `External`.
Add it under `components:` in the `profile.yaml` file of the profile.

```yaml
- component:
    type: MqttSubscriber
    id: MqttSubscriber1
    name: MQTT Subscriber
    tagTreeParentPath: /
    url: mqtt://BROKER_HOST
    brokerPort: 1883
    autoConnect: true
    topicFilter: spBv1.0/Plant1/#
    hostId: Profinity
    tagPathPrefix: External
```

Replace `BROKER_HOST` with the address of your broker.
Each value is a setting from the [Settings](#settings) section.

## Where tags appear

An incoming metric is written to a path built from the **Tag path prefix** and the Sparkplug group, edge node, device, and metric names:

```
{prefix}/{groupId}/{edgeNodeId}/{deviceId}/{metric segments}
```

For example, with the prefix `External`, group `Plant1`, edge node `Node1`, device `Pump` and metric `Temp/Out`, the tag path is `External/Plant1/Node1/Pump/Temp/Out`.
The device segment is omitted for a node-level metric, and present for a device-level metric.

These are Sparkplug B terms. An edge node is the MQTT client that connects to the broker and publishes for a site, a device is a piece of equipment attached to an edge node, and a metric is one named data point. A death message is the message that the broker publishes for an edge node when it disconnects unexpectedly. As of November 2026, the [Eclipse Sparkplug specification](https://sparkplug.eclipse.org/specification/) defines each of these.
A metric name that contains `/` adds further segments beneath the device.

!!! warning "Subscribed tags are read-only"
    A tag the MQTT Subscriber creates cannot be written to from a dashboard, a script or any other source, and the write is rejected.
    The only thing that changes the value of one of these tags is the next Sparkplug message for that metric.
    A lost broker connection, or a death message for the node or device, marks the tags **Stale** and keeps their last value.

To react to an incoming value, use a **Run on tag change** script that watches the tag.
The script reads the new sample as it would for any other tag change, and it is not given the raw MQTT payload.
Refer to [Script Types](../../Developing_with_Profinity/Scripting/Script_Types/index.md) for the script types.

If an incoming metric's path is already used by something that is not one of this subscriber's own tags, that one metric is skipped and a warning is written to the log.
Examples are an existing device tag, a Tag Relay mirror, a writable tag that a script component owns, or a [derived tag](../../Tags/Derived_Tags/index.md).
The rest of the message is still applied. To stop the skip, remove the other tag at that path, or change the **Tag path prefix** so that the metric is written beneath a subtree that holds no other tags.

## Sparkplug behaviour

The subscriber applies data from both node-level and device-level publishers, and skips command and state messages and metric types that it does not support.
It never writes command or state messages to a tag, even under the default `spBv1.0/#` filter.

### Messages the subscriber applies

| Message | What the subscriber does |
|---|---|
| `NBIRTH` | Starts the node session, which must begin at sequence 0, and makes the node's metrics known. Metrics from an earlier session that are missing from it become **Stale**. |
| `NDATA` | Writes the metric values to their tags. |
| `DBIRTH` | Makes the device's metrics known. Metrics of that device that are missing from it become **Stale**. |
| `DDATA` | Writes the device's metric values to their tags. |
| `NDEATH` | Marks every metric of that node **Stale** and ends the node session. |
| `DDEATH` | Marks every metric of that device **Stale**. |

The subscriber ignores `NCMD`, `DCMD` and `STATE` messages.
A broker disconnect marks all subscriber tags **Stale**.

### Host state

While connected, the subscriber announces itself to the broker as online under its **Host ID**.
It publishes an offline state when the subscriber stops.
The broker retains the state message, so a Sparkplug-aware consumer can see the last known state.

### Sequence gaps and metric death {#sequence-gaps-and-rebirth}

When a message arrives out of sequence, the subscriber asks the edge node to republish its data.
It does not apply the out-of-sequence values as current values.

When a metric dies, or a later announcement from the edge node omits a known metric, the subscriber keeps the tag and sets its quality to **Stale**.
History and dashboard bindings against that tag path keep working and show the value as no longer live.
For how Profinity shows data quality, refer to [Tags](../../Tags/index.md).

### Data types and malformed payloads {#data-types}

The subscriber supports scalar metric types only: boolean, string, Int8, Int16, Int32, Int64, UInt8, UInt16, UInt32, UInt64, float, double, and DateTime.
It skips dataset, template, bytes, and property-set values.
It also skips a metric until the edge node announces that metric's name.
The subscriber logs and drops a payload it cannot decode, and stays connected.

## Reconnection

While the broker is down, at start or after a lost connection, the subscriber stays in **Error** and reconnects by itself, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md).

## Troubleshooting

The MQTT Subscriber shows **On** while it is connected to the broker, **Error** while it is running and disconnected, and **Off** when it is stopped.
While it is in **Error**, it retries as described under [Reconnection](#reconnection).

Check the [Logs](../../Administration/Logs_Config.md) for the underlying message first.

| What you see | Cause | What to do |
|---|---|---|
| The status shows **Error**. | The **Server URL** scheme or **Broker port** does not match the broker. | Correct the scheme and port. |
| The status shows **Error**. | The broker does not accept the **Username** and **Password**. | Correct the credentials. |
| The status stays **Off**. | One of **Server URL**, **Topic filter**, **Host ID** or **Tag path prefix** is not set, so the subscriber stays off. | Set all four. |
| The status shows **On** but no tags appear. | The **Topic filter** is set to a different group from the one you expect. | Change the **Topic filter** to cover that group. |

Use the [MQTT Publisher](MQTT_Publisher.md) or [Webhook Publisher](Webhook_Publisher.md) to send data out, and [Tag Relays](../Tag_Relays/index.md) to share tags between Profinity instances.
