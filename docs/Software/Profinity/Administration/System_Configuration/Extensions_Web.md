---
title: Extensions Web
description: "Configure the second web server that hosts custom applications and the Profinity API, with its ports, API, and Swagger options."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Extensions Web

Profinity can run a second, separate web server.
It serves custom applications and gives access to the same APIs that Profinity itself uses for all functionality.
You configure this second server on the **Extensions web** tab.

It is off by default and needs a Server licence (Server or Enterprise edition).
Profinity shows the **Extensions web** tab, and lets you turn on the second web server, only with a Server licence.
With a Server licence, the address options work as they do on the **Web** tab, so you can use 0.0.0.0 or a specific address.

Saving changes on any System Configuration tab restarts Profinity.
Refer to [System Configuration](index.md) for what to expect.

The Extensions Web server hosts custom [kiosk](../Kiosk_Mode.md) applications and custom web applications, such as an in-vehicle display, that call the Profinity API.

<figure markdown>
![Extensions Web tab of System Configuration showing the web server options](../../images/extensions_web.png)
<figcaption>Extensions Web Menu</figcaption>
</figure>

The HTTP, HTTPS, and certificate options are the same as on the **Web** tab, described in [Profinity Web](Profinity_Web.md) and [HTTPS certificates](Profinity_Web.md#https-certificates).
The default ports differ: 19080 for HTTP and 19443 for HTTPS, so that they do not collide with the main Profinity Web ports.
The tab has these additional options:

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
|`Enable Profinity Web Server` | On or off | Off | Starts the second web server, which serves extensions on their own ports. |
|`Enable Profinity API` | On or off | Off | Makes the Profinity API available through the second web server. |
|`Enable Swagger on API` | On or off | Off | Shows the [Swagger UI](https://swagger.io/tools/swagger-ui/), an interactive API page on your Profinity instance. You can turn it on only when the Profinity API is on. |
