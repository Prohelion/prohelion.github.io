---
title: Migrate from Profinity V1 to V2
description: "Move from Profinity V1 to V2 with a clean installation, because the two versions are not compatible and there is no downgrade path."
type: task
owner: Documentation
last_reviewed: 2026-10-14
---

# Migrate from Profinity V1 to V2

Profinity V2 is a significant architectural upgrade from V1, which ran on Windows only.
It keeps the functionality of V1 and adds a web-based interface and an expanded API.
The two versions are not compatible.
The incompatibilities are:

- V1 cannot open V2 [profiles](../../Administration/Profiles.md).
- Neither version can use the system configuration of the other.
- The API structure and endpoints differ between the versions.

Migration has no downgrade path, so keep your V1 backups.
To upgrade from Profinity 2.2 to Profinity 2.3, refer to [Upgrade from Profinity 2.2](./Upgrade_From_2_2.md).

Prohelion recommends a clean installation of V2, removing V1 before you install V2.

Before you begin, have the V2 installer for your platform, and administrator rights on the Windows computer for the V2 install.
Uninstall V1 while signed in to Windows as the user account that installed V1.

1. Copy the V1 profiles, configuration files, CAN database (DBC) files, and any custom scripts or data to a location outside the V1 installation and its profile directory.
   Write down the component settings and addresses, and any custom V1 settings you want to replicate in V2.
2. Check that every file you copied in step 1 is there and opens.
    Then uninstall V1 by running the V1 Windows installer and choosing its uninstall option.
    Remove the files in the V1 profile directory, `Documents\Prohelion\Profinity`.

    !!! warning "There is no downgrade path"
        Keep your V1 backups.

3. Install V2 as a new installation, not as an upgrade of V1, for your platform: [Windows](../Windows_Installation.md), [Linux and macOS](../Linux_and_macOS_Installation.md), or [Docker](../Docker/index.md).
   Confirm that V2 is running.
4. Recreate the configuration.
   Create new profiles and add components in the V2 interface.
   Upload each DBC file in the **Upload DBC file (optional)** setting of its Custom Component, and set the system settings for your environment.
5. Check that Profinity detects every component and that each one has the right settings.
   Test the critical functions before you put the system into production.
6. Review the security settings and user accounts, starting with the default administrator password described in the [Security guide](../Security.md#default-credentials).

## Get help

If something goes wrong during migration, check the installation page for your platform and the [System configuration](../../Administration/System_Configuration/index.md) documentation.
You can also contact [Prohelion Support](https://prohelion.atlassian.net/servicedesk/customer/portals), or report the issue with the [Feedback](../../Administration/Feedback.md) feature in Profinity.
