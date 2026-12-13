---
title: How to create a new profile
description: "Create a Profinity profile for a site, location, or test setup, which becomes the active profile, then add components to it."
type: task
owner: Documentation
last_reviewed: 2026-10-14
---

# How to create a new profile

Create a new [profile](../Getting_Started/Profiles.md) to manage different configurations for different setups or locations.
You create a profile by adding one, or by importing a Profile Pack from another Profinity instance.
You need Profinity running, and the **Modify profiles** permission, which allows profiles to be added and switched ([Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md)).

1. In the side menu, select **ADMIN**, then the **Profile** pill.
   The profile list opens.
2. Select **Add profile**.
   The dialog opens on its **Profile** tab.
3. Enter a unique **Profile name** that identifies the site or purpose, for example "Production Site" or "Test Rig".
4. Optional: Enter a **Description**.
5. Select **ADD PROFILE**.
   Profinity creates the profile and makes it the active profile immediately, while Profinity keeps running.

<figure markdown>
![The Add profile dialog on its Profile tab, with the Profile name, Description, and More information fields, the Home and Tags tabs, and the ADD PROFILE button](../images/add-profile-dialog.png)
<figcaption>The Add profile dialog</figcaption>
</figure>

To check, close the dialog.
The profile list reloads, and the row of the new profile is marked **ACTIVE**.
The side menu shows components once you add some.

To import a Profile Pack instead, close the dialog, select **UPLOAD PROFILE PACK** on the profile list, and choose the ZIP file that you downloaded from the other Profinity instance, as [Manage profiles](../Administration/Manage_Profiles.md#import-a-profile-pack) describes.
A Profile Pack is a ZIP of a profile's folder, and [Profiles](../Administration/Profiles.md#profile-packs) lists what it contains.
Each profile keeps its own components, so a component added to one profile does not appear in another.
**ACTIVATE** on any row switches to that profile.

With the new profile active, add components to it and configure their settings, as [How to add a component to your profile](./Add_Component_to_Profile.md) describes.
Profinity saves changes to the profile, such as components added to it, with the profile.
A profile can also use a **Custom home dashboard**, which [Profile Dashboard](../Administration/Profile_Dashboard.md) describes.

[Manage profiles](../Administration/Manage_Profiles.md) covers activating, renaming, importing, and downloading profiles.
