---
title: OPC UA Client
description: Poll the nodes of a remote OPC UA server into Profinity tags, with a point map of NodeIds, optional user name and password, and certificate trust settings.
type: component
owner: Documentation
last_reviewed: 2026-11-02
---

# OPC UA Client

The **OPC UA Client** connects to a remote Open Platform Communications Unified Architecture (OPC UA) server and polls the nodes you list into Profinity tags.
Use it to bring values from a programmable logic controller (PLC), a supervisory control and data acquisition (SCADA) system or another OPC UA server into Profinity.
Add one client for each server you want to read.
The OPC UA plugin also provides the [OPC UA Server](OPC_UA_Server.md), and you can use the two components on their own or together.

For a Siemens S7-1200 or S7-1500, the OPC UA Client against the PLC's built-in OPC UA server lets you read symbolic tags by name, which the [S7](S7.md) component cannot do.

<figure markdown>
```mermaid
flowchart LR
    subgraph Hardware["Hardware"]
        Source["OPC UA server"]
    end
    subgraph Profinity["Profinity"]
        Client["OPC UA Client"] --> Tags
    end
    Source --> Client
```
<figcaption>The OPC UA Client in Profinity polls nodes from a remote OPC UA server and publishes each as a tag</figcaption>
</figure>

!!! info "Licence required"
    The OPC UA plugin requires the **Industrial Protocols** licensed component group, and [Install an industrial protocol plugin](Industrial_Protocol_Components.md#install-a-plugin) explains how to obtain, install, and licence it.

Add the client to your [Profile](../../Getting_Started/Profiles.md) from the **Industrial Protocols** group of the **AVAILABLE COMPONENTS** list, as described in [How to add a component to your profile](../../How_To_Guides/Add_Component_to_Profile.md).
You can change the settings later from the component's **Change Settings** menu action.

Viewing the dashboard requires the **Security administration** permission, described under [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).

## Quick start

1. Select **ADD COMPONENT**, then select **OPC UA Client** in the **Industrial Protocols** group.
2. On the **Settings** tab, check that **Name** is unique within the profile. The default is `OPC UA Client`.
3. On the **Communications** tab, set **Endpoint URL** to the address of the server, starting with `opc.tcp://`.
4. On the **Points** tab, select **New point**, then enter a **Name** and a **NodeId**.
5. Select **ADD COMPONENT** at the bottom of the dialog, or **SAVE** when you change an existing component.
6. If **Auto connect** is off, which is its default, switch the component on with the **Connect / Disconnect** menu action.
7. On the component dashboard, check that **STATUS** shows **Connected** and **CONNECTED** is true. The tags under the component's `Points` tags show Good quality and a changing value.

## Settings

The settings dialog has **Settings**, **Communications**, **Points**, and **Security** tabs.
**Name** is in the **Component identifier** group of the **Settings** tab, with **Tag tree path**, and must be unique within the profile.
The default name is `OPC UA Client`.
The **Points** tab holds the [point map](#point-map), and the **Security** tab controls who can see the component, as described in [Restrict a component or collection](../../Administration/Users_and_Access/Component_And_Collection_Security/Restrict_a_Component_or_Collection.md).
Every other setting is in the **Communications** group of the **Communications** tab.

<figure markdown>
![The OPC UA Client settings dialog on its Communications tab, with the Communications group holding the endpoint URL, security and sign-in options, certificate trust, polling and reconnect timings, and Auto connect](../../images/opc-ua-client-settings.png)
<figcaption>OPC UA Client communications settings</figcaption>
</figure>

| Setting | Group | Type | Default | Effect |
|---|---|---|---|---|
| **Endpoint URL** | **Communications** | Text | `opc.tcp://127.0.0.1:4840` | The address of the server. Required, and must start with `opc.tcp://`. |
| **Use security** | **Communications** | On or off | Off | When off, the client connects without message security. Turn it on to connect to an endpoint that uses security (message signing or encryption). When the server offers no such endpoint, the connection fails with the message "No OPC UA endpoint was selected for" and the address, and Profinity does not fall back to an unsecured connection. |
| **Username** | **Communications** | Text | Empty | An optional user name. Leave it empty to connect anonymously. |
| **Password** | **Communications** | Secret | Empty | The password for the user name. Profinity stores it encrypted. |
| **Trust all server certificates** | **Communications** | On or off | Off | Skips validation of the server's certificate. Turn it on only when connecting to a trusted endpoint that uses a self-signed certificate. |
| **Poll interval (ms)** | **Communications** | Whole number (ms) | `1000` | How often Profinity reads the node map, in milliseconds. Between `50` and `600000`. |
| **Request timeout (ms)** | **Communications** | Whole number (ms) | `5000` | How long Profinity waits for the server to answer a request, in milliseconds. Between `50` and `60000`. |
| **Reconnect delay (ms)** | **Communications** | Whole number (ms) | `2000` | How long Profinity waits between connection attempts, in milliseconds. Between `0` and `600000`. |
| **Auto connect** | **Communications** | On or off | Off | Connects to the server automatically when the profile loads, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md#the-auto-connect-switch). |

With **Auto connect** on, Profinity keeps trying to connect when the server is down at start and after a connection is lost, as described in [Connections and reconnecting](../Connections_and_Reconnecting.md). With **Auto connect** off, it connects only after you switch the component on.

!!! warning "Trusting certificates"
    **Trust all server certificates** removes the check that proves you are talking to the server you intended.
    Use it only on a trusted network, and where you can, place the server's certificate in the `trusted` folder instead, as described in [OPC UA certificates](#opc-ua-certificates).

### Point map

The point map lists the OPC UA nodes to read.
Each row becomes one tag.

For folders and **Browse**, refer to [Industrial protocol components](Industrial_Protocol_Components.md#point-map).
Browse the server once the client is connected:

1. Select **SAVE**.
2. On the component dashboard, check that **STATUS** shows **Connected** and **CONNECTED** is true.
3. Select **Browse**. It lists the saved server one folder at a time, using the endpoint last saved. If the client is not connected, **Browse** shows "OPC UA client is not connected."

| Column | Type | Default | Description |
|---|---|---|---|
| **Name** | Text | Empty | The name of the tag under the component's `Points` tags. It must be unique in its folder. Another folder can use the same name. |
| **NodeId** | Text | Empty | The identifier of the node on the server, for example `ns=2;s=Temp`. Required for every named point. |
| **Writable** | On or off | Off | Allows Profinity to write the node from the tag. Nodes stay read-only unless you turn this on. |
| **Unit** | Text | Empty | An optional unit label for the tag. |

## OPC UA certificates

This component and the [OPC UA Server](OPC_UA_Server.md) keep their application certificates in the `opcua_pki` folder.
The folder is inside the Profinity data folder of the account that runs Profinity.
Its sub-folders are `own`, `trusted`, `issuer` and `rejected`.
The folder is at:

- Windows: `%LocalAppData%\Prohelion\Profinity\opcua_pki`
- macOS: `~/Library/Application Support/Prohelion/Profinity/opcua_pki`
- Linux: `~/.local/share/Prohelion/Profinity/opcua_pki`

The folder follows the home folder of the account that runs Profinity, not the `PROFINITY_HOME` environment variable (see [Environment variables](../../Installation/Environment_Variables.md)) or the `/var/lib/prohelion/profinity` data folder.
In Docker it therefore sits inside the container rather than in the data volume, and Profinity creates the certificates again if the container is recreated.
For a LocalSystem service on 64-bit Windows, the folder is under `C:\Windows\System32\config\systemprofile\AppData\Local\Prohelion\Profinity\opcua_pki`. The 32-bit (x86) build uses `C:\Windows\SysWOW64\config\systemprofile\AppData\Local\Prohelion\Profinity\opcua_pki`.

To trust a certificate explicitly, rather than trusting all, place it in `trusted`.
Profinity places refused certificates in `rejected`.
A connection that fails on a certificate leaves the refused certificate there. To trust it, move it into `trusted`. To remove a certificate, delete its file from the folder, using your operating system's file tools.

The `own` folder holds Profinity's own certificate and private key, which the library creates automatically. The `issuer` folder holds the CA certificates that validate the chain of a peer's certificate. Add a CA certificate there only when the peer's certificate is CA-signed.

The **Trust all server certificates** setting of this component and the **Trust all client certificates** setting of the [OPC UA Server](OPC_UA_Server.md) skip certificate validation instead.

## Dashboard

The component has a dashboard showing its **STATUS** and whether it is **CONNECTED** to the server.
It also shows the number of values read (**RECEIVED**) and values written (**SENT**).
The client has a **Connect / Disconnect** menu action.

Values polled by the client behave like any other tag, so they can be shown on a [dashboard](../Dashboard/Dashboard_Component.md), logged, watched by a rule, or read by a script.

## Example

This example is for illustration only.
Add this list item under the existing `components:` key in the `profile.yaml` file of the profile, and replace `OPC_SERVER_HOST` with the address of your OPC UA server.

```yaml
- component:
    name: Plant OPC UA Client
    type: OpcUaClient
    endpointUrl: opc.tcp://OPC_SERVER_HOST:4840
    useSecurity: false
    pollIntervalMilliseconds: 1000
    requestTimeoutMilliseconds: 5000
    reconnectDelayMilliseconds: 2000
    autoConnect: true
    points:
      - name: Temp
        nodeId: ns=2;s=Temp
        writable: false
```

This client reads the node `ns=2;s=Temp` once a second and publishes it as the tag `Temp` under the component's `Points` tags.

## Troubleshooting

Each point's tag is created as soon as its row exists and shows **Unavailable** quality until the first poll reads it.
After that a successful read gives Good quality, and a node that cannot be read is marked as Bad quality.
Check the usual causes in this table before reading the [Log](../../Administration/Logs_Config.md) for the reason.

| What you see | Cause | What to do |
|---|---|---|
| A point shows Bad quality | The server does not have the **NodeId**. | Correct the point map row to a node that exists on the server. |
| **STATUS** does not show **Connected** | The **Endpoint URL** does not start with `opc.tcp://`, or cannot be reached. | Enter the server's address starting with `opc.tcp://`, and check that Profinity can reach it. |
| **STATUS** does not show **Connected** | The server certificate is in the `rejected` folder. | Move the certificate into `trusted` once you have confirmed it, as described in [OPC UA certificates](#opc-ua-certificates). |

Refer to [Connections and reconnecting](../Connections_and_Reconnecting.md) for how the Log records failed reads and recovery.
