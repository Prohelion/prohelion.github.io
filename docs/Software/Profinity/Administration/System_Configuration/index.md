---
title: System Configuration
description: "Find the System Configuration tab for application, logging, discovery, web, extensions web, tags, security, AI, and theme settings."
type: index
owner: Documentation
last_reviewed: 2026-10-14
---

# System Configuration

The **System Configuration** pill is on the **ADMIN** page, which you open by selecting **ADMIN** in the side menu.
It holds the configuration options for the core Profinity instance.
The settings are grouped into tabs, and each tab has its own page, listed in the **Tabs at a glance** table.
**System Configuration** opens on its **Application config** tab.

<figure markdown>
![The System Configuration dialog open on its Application config tab, with the row of tabs across the top and the RELOAD and SAVE buttons at the foot](../../images/app_configuration.png)
<figcaption>System Configuration, open on the Application config tab</figcaption>
</figure>

!!! warning "Saving changes restarts Profinity"
    Saving changes in **System Configuration** restarts Profinity and interrupts all active sessions.
    Enabling or disabling components on the [Choose available components](../Choose_Available_Components.md) page applies immediately, while Profinity keeps running.

    After the save, Profinity shows a "Restarting, please wait..." message and checks Profinity every two seconds.
    It refreshes the settings automatically once Profinity is running again, so you do not need to reload the page.
    If Profinity has not returned to the running state within 60 seconds, Profinity reports that the restart is taking longer than expected.
    The [System Information](../System_Info.md) page shows the current Profinity state.

If Profinity does not start because `config.yaml` or `security.yaml` is invalid, refer to [When a configuration file is invalid](Invalid_Configuration_Files.md).

## Tabs at a glance

| Tab                | What it controls | Page |
|--------------------|------------------|------------|
| Application config| Packet retention, updates, tag history window and scripting| [Application config](Application_Config.md) |
| AI| The Profinity AI assistant and the Model Context Protocol (MCP) server| [AI Settings](AI_Settings.md) |
| Logging| Log level, rollover size and retained logs| [Logging](Logging.md) |
| Discovery| The local area network (LAN) heartbeat that lets Profinity Mobile find this server| [Discovery](Discovery.md) |
| Web| The main HTTP and HTTPS web server and its certificates| [Profinity Web](Profinity_Web.md) |
| Extensions web| A second web server for custom applications and the API| [Extensions web](Extensions_Web.md) |
| Tags| Limits for the in-memory tag history buffer| [Tags](Tags.md) |
| Security| Sign-in, passwords, sessions, and lockout, two-factor, single sign-on (SSO), System for Cross-domain Identity Management (SCIM), and Security Information and Event Management (SIEM)| [Security](Security/index.md) |
| Themes| Upload, download, and restore the theme pack, shown when the licence includes themes. These actions apply with no restart| [Themes and branding](../../Customising_Profinity/Theming/index.md) |
