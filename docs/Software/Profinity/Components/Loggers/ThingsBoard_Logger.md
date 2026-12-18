---
title: ThingsBoard Logger
description: "Send Profinity tag values to a ThingsBoard device with the ThingsBoard Logger, including settings, licensing, and network requirements."
type: component
owner: Documentation
last_reviewed: 2026-11-09
---

# ThingsBoard Logger

The ThingsBoard Logger publishes the values of selected [tag collections](../../Tags/Collections/index.md) from a Profile to a device in ThingsBoard.
In Snapshot mode it sends the current value of each member at each Update interval (seconds).
In On change and Everything modes, the Update interval sets the flush timing.
It appears under **Loggers** in **ADD COMPONENT** after you install the ThingsBoard Logger plugin.
A Profile holds only one.

The logger needs the Data Relay licensed feature.
Refer to [Install and manage plugins](../../Administration/Install_and_Manage_Plugins.md) to install the plugin, and to [Licensing](../../Licensing.md) for the editions that include Data Relay.

<figure markdown>
```mermaid
flowchart LR
    subgraph Server["Profinity server"]
        Tags --> Collections["Tag collections"] --> Component["ThingsBoard Logger"]
    end
    subgraph Cloud["ThingsBoard"]
        Device
    end
    Component --> Device
```
<figcaption>The ThingsBoard Logger sends tag collections from the Profinity server to a ThingsBoard device over Message Queuing Telemetry Transport (MQTT)</figcaption>
</figure>

!!! info "Licence required"
    The ThingsBoard Logger requires the **Data Relay** licensed feature, included in the **Server** and **Enterprise** editions.
    Without it the component is unavailable.
    Refer to [Licensing](../../Licensing.md) for what each edition includes.

## Quick start

You need the Data Relay licensed feature, the ThingsBoard Logger plugin installed, and the access token and device ID for the ThingsBoard device.

1. Install the ThingsBoard Logger plugin. Refer to [Install and manage plugins](../../Administration/Install_and_Manage_Plugins.md).
2. Add **ThingsBoard Logger** from **ADD COMPONENT**, under **Loggers**. A Profile holds only one.
3. Enter the device's access token in **ThingsBoard access token**.
4. Enter the device ID in **ThingsBoard device ID**.
5. Under **Collections**, select at least one tag collection. The component needs one before it can start.
6. Select **ADD COMPONENT** at the bottom of the dialog.
   The dialog closes and the component appears in the profile.
7. Check that the component status shows **On**. If it shows **Error**, read the Profinity System Logs for the reason.

## Settings

Only one ThingsBoard Logger can exist in a Profile.
Add it from **ADD COMPONENT** (refer to [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md)) and choose **ThingsBoard Logger** under **Loggers**.
Complete the settings in the following table.
The settings dialog shows **Component identifier**, with the component's **Name** and **Tag tree path**, then the **Connection settings** and **Logger settings** groups.
The capture holds an example device ID, a masked access token, and a selected collection.

<figure markdown>
![The ThingsBoard Logger settings dialog on its Settings tab, with the Component identifier, Connection settings, and Logger settings groups, and the access token masked](../../images/thingsboard-logger-settings.png)
<figcaption>ThingsBoard Logger settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Name** | **Component identifier** | Text | ThingsBoard Logger | The name shown in the Profile. |
| **ThingsBoard access token** | **Connection settings** | Secret | None | The access token for the device. Required, and stored encrypted. |
| **ThingsBoard device ID** | **Connection settings** | Text | None | The device ID in ThingsBoard. Required. Profinity also uses it as the MQTT client ID. |
| **Server URL** | **Connection settings** | Text | `mqtts://mqtt.thingsboard.cloud:8883/` | The ThingsBoard MQTT server. The default is ThingsBoard Cloud with TLS. Change it for another region or your own server. An `mqtt://` address is unencrypted and sends the access token in clear text. |
| **Trust all server certificates** | **Connection settings** | On or off | Off | Turns off Transport Layer Security (TLS) server certificate validation. It applies only to an `mqtts://` address. Turn it on only for your own ThingsBoard server that uses a self-signed certificate. |
| **Update interval (seconds)** | **Logger settings** | Time | 60 | Seconds between samples sent to ThingsBoard, from 1 to 86400. |
| **Logging mode** | **Logger settings** | Choice | Snapshot | Chooses between **Snapshot**, **On change** and **Everything**. Refer to [Logging modes](../Logging_Modes.md) for what each mode sends. |
| **Collections** | **Logger settings** | Choice | None | The tag collections to send. At least one is required. |
| **Auto connect** | **Logger settings** | On or off | On | Starts sending when the Profile loads. Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md). |

The component needs a collection before it can start.
It connects out from the Profinity server to the ThingsBoard server in the **Server URL** setting, so the firewall or network must allow that outbound connection. ThingsBoard Cloud uses port 8883 with TLS and port 1883 without it.
No inbound port is needed.



## Example

This example is for illustration.
It sends a snapshot of one tag collection to a ThingsBoard Cloud device every 60 seconds.
Select **ADD COMPONENT**, then select **ThingsBoard Logger** in the **Loggers** group, and enter these values.

- **ThingsBoard access token**: the access token of the device
- **ThingsBoard device ID**: the device ID from ThingsBoard
- **Server URL**: leave the default, `mqtts://mqtt.thingsboard.cloud:8883/`
- **Logging mode**: **Snapshot**
- **Update interval (seconds)**: `60`
- **Collections**: one collection from the profile

## Troubleshooting

To save the component, enter an access token and a device ID.

| What you see | Cause | What to do |
|---|---|---|
| The message "You must provide a device access token." | The access token is empty. | Enter the access token. |
| The message "You must provide a device ID." | The device ID is empty. | Enter the device ID. |
| ThingsBoard Logger is not in **ADD COMPONENT** | The plugin is not installed, or Data Relay is not licensed. | Install the plugin and check the licence for the Profile. |
| No data reaches ThingsBoard after you add the component | The token and device ID do not match the device in ThingsBoard. | Check the token and device ID against the device in ThingsBoard. |
| No data reaches ThingsBoard after you add the component | No collection is selected. | Select at least one collection. |
| No data reaches ThingsBoard after you add the component | Outbound traffic on port 1883, or on 8883 with TLS, is blocked. | Allow outbound traffic on the port you use. |

Then read the Profinity logs for the connection error.
For the shared settings of MQTT components, refer to [MQTT Publisher](../Publishers_and_Subscribers/MQTT_Publisher.md).
