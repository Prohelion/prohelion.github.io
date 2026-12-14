---
title: Kiosk Mode
description: "Set up automatic sign-in for kiosk displays and unattended monitoring stations, bypassing the login page for a specific profile."
type: concept
owner: Documentation
last_reviewed: 2026-11-09
---

# Kiosk Mode

Kiosk Mode signs a display in automatically as a user you choose, so nobody at the display has to sign in.
It suits kiosk displays, public terminals, and dedicated monitoring stations that stay signed in without anyone at the keyboard.
You set it per [profile](Profiles.md), and it applies whenever that profile is the active profile.

!!! warning "A kiosk session inherits the kiosk user's permissions"
    Anyone who can reach a kiosk display, or the Profinity web address of a kiosk profile, acts as the kiosk user with every permission that user holds.
    Profinity lists any enabled user in the Kiosk mode user dropdown, including administrators, so choose a dedicated user with the minimum permissions required.
    Refer to [Choosing the kiosk user](#choosing-the-kiosk-user).

## Enabling Kiosk Mode

To set Kiosk Mode for a profile, open the **Home** tab of the profile settings, select **Kiosk mode**, and choose a **Kiosk mode user**.
The user must be enabled, as described in [Choosing the kiosk user](#choosing-the-kiosk-user).
The steps, together with the browser and operating system setup that opens Profinity full screen on the display, are in [How to set up Profinity as a kiosk application](../How_To_Guides/Set_Up_Profinity_as_Kiosk.md).

<figure markdown>
![The Home tab of a profile's settings, with Kiosk mode selected and kiosk-display chosen as the Kiosk mode user, above the Dashboard group and the SAVE button](../images/kiosk-mode-home-tab.png)
<figcaption>Kiosk mode on the Home tab of the profile settings</figcaption>
</figure>

Profinity rejects the save if Kiosk Mode is enabled without a Kiosk mode user.
It also rejects the save if the selected user no longer exists or has been disabled.

Kiosk Mode applies only to the active profile.
A display signs in automatically when a profile with Kiosk Mode enabled is active.
Normal login is required when a profile without Kiosk Mode becomes active.

## What the display does

When a browser opens Profinity on a profile with Kiosk Mode enabled, the login page appears briefly and then signs in as the kiosk user.
This takes a few seconds and needs no username or password from anyone at the display.

If someone signs out on purpose, Profinity does not sign the display back in automatically, so that a person can log in as a different user.
The login page stays on the credentials form and shows a **Return to kiosk** button, which resumes the kiosk session.

Profinity checks Kiosk Mode continuously while the display is signed in.
The display is signed out within a few seconds, and the normal login page is shown, if an administrator does any of these:

- Disables Kiosk Mode.
- Changes the Kiosk mode user.
- Switches to a profile without Kiosk Mode.

The previous kiosk session can no longer be used.

## Choosing the kiosk user

The kiosk user must exist and must be enabled.
Profinity does not restrict which roles that user holds, so the user's permissions are the only control over what an unattended display can do.

Create a dedicated account for the purpose, such as `kiosk-display`, rather than reusing a person's account.
A dedicated account also makes kiosk access identifiable in the system logs.
You create users in **Users & Groups**, which needs a Server licence, as described in [Licensing](../Licensing.md).

Assign the dedicated account a read-only role built from view permissions only, as described in [Create a role](./Users_and_Access/Create_a_Role.md#which-roles-to-create).
Never select an administrator or a user holding a high-risk permission such as **Send CAN messages**, because anyone at the display would inherit it.
On a Windows desktop installation without a Server licence there are no user accounts to select, so Kiosk Mode needs a Server licence and a dedicated user first.

A kiosk session expires after the **Access token lifetime (minutes)** set in [Session policy and login lockout](System_Configuration/Security/Session_Policy.md).
The default is 120 minutes.
A display that runs unattended for months can use a kiosk user with **Service account** turned on, whose session lasts indefinitely.

Treat that account with the same care as any long-lived credential.
Review the kiosk user from time to time to confirm it is still appropriate and enabled.
Disable Kiosk Mode on any profile that no longer needs it.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| The login page is shown instead of signing in. | The profile is inactive, Kiosk Mode is disabled on the profile, or no valid, enabled user is selected as the Kiosk mode user. | Confirm that the profile is the active profile, that Kiosk Mode is enabled on it, and that a valid, enabled user is selected as the Kiosk mode user. If the display was signed out on purpose, select **Return to kiosk**. |
| The display shows the wrong profile. | Kiosk Mode signs in to the active profile only. | Make the intended profile active. |
| The display was signed out unexpectedly. | Kiosk Mode was disabled, the Kiosk mode user was changed, or a different profile was made active. | Check the profile settings and sign the display in again. |
| A user is missing from the Kiosk mode user dropdown. | Only enabled users are listed. | Enable the user in [Managing users](./Users_and_Access/Manage_Users.md). |
| The save is rejected. | Kiosk Mode needs an enabled user to provide the login credentials. | Select an existing, enabled user before saving. |

To set up the display itself, refer to [How to set up Profinity as a kiosk application](../How_To_Guides/Set_Up_Profinity_as_Kiosk.md).
