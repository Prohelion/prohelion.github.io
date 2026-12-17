---
title: MFA account management
description: "Reset a user's multi-factor authentication or password as an administrator, and manage your own authenticator from the ADMIN page."
type: task
owner: Documentation
last_reviewed: 2026-10-14
---

# MFA account management

A user manages their own authenticator from the **ADMIN** page.
An administrator resets another user's authenticator or password from the **User Actions** tab of that user's settings dialog.
The self-service pill and the administrator resets apply to **local** users when the site **Sign-in method** is **Local**.
Each section below lists its other conditions.
[Two-factor authentication](../System_Configuration/Security/Two_Factor_Authentication/index.md) describes the policy that requires multi-factor authentication (MFA).

Users who sign in through single sign-on (SSO) manage MFA and credentials in the identity provider.
**Reset MFA** and **Reset Password** are not used for them, so reset their authenticator or password in the identity provider.

## Self-service management

When the site **Sign-in method** is **Local** and **Enforce two-factor for local users** is on, a signed-in user sees a **Two-Factor Authentication** pill.
The pill is in the **Account** group of the **ADMIN** page, next to **Change My Password**.
The pill is not shown in a kiosk session.

It appears only while the site enforces two-factor authentication.
While the site enforces it, sign-in requires set-up, so a user cannot skip enrolment.
To open it, select **ADMIN** in the side menu and then the pill.

The dialog states whether two-factor authentication is enabled and how many recovery codes remain.
It offers **Reset authenticator** and **Regenerate recovery codes**.
**Reset authenticator** asks for a code from the current authenticator app before it issues a new one.
A user who has lost the app cannot use it, and asks an administrator for a reset instead.

Where the site allows security keys, the dialog also holds the panel for registering one, as described in [Sign in with two-factor authentication](../System_Configuration/Security/Two_Factor_Authentication/Two_Factor_Sign_In.md#register-a-security-key).

## Administrator reset of MFA

A user with the **Security administration** permission can clear another user's authenticator.
The site **Sign-in method** must be **Local**, the site must enforce two-factor authentication, and the licence must include the **Two-Factor Authentication** feature.
Otherwise Profinity hides **Reset MFA**.

Reset MFA deletes the user's authenticator and recovery codes and signs them out of every session, and you cannot undo it.

1. Select **ADMIN** in the side menu, then **Users & Roles**.
2. Select the other user's row to open their settings dialog.
3. Select the **User Actions** tab.
4. Select **Reset MFA**, then select **Reset MFA** again in the confirmation prompt.

Profinity then shows a notification and reloads the user's settings.
The user must then set up two-factor authentication again at their next sign-in.

Profinity hides **Reset MFA** on the administrator's own **User Actions** tab, and on the tab of a [service account](./Service_Accounts.md).
An administrator manages their own authenticator with the **Two-Factor Authentication** pill on the **ADMIN** page.

## Administrator reset of a password

**Reset Password** is also on the **User Actions** tab of the other user's settings dialog.
Select **Reset Password**, then select **Reset Password** again in the confirmation prompt.
You need the **Security administration** permission, the same as for **Reset MFA**.
It requires the user to choose a new password at the next sign-in and signs out the user's active sessions, as described in [Password policy](../System_Configuration/Security/Password_Policy.md#forced-password-change).
Profinity hides it on the administrator's own account, as it does **Reset MFA**.
Unlike **Reset MFA**, it also appears on the tab of a service account.
It appears only when the site **Sign-in method** is **Local**.

## Related documentation

- [Managing users](Manage_Users.md)
- [Roles and permissions](Roles_and_Permissions.md)
- [Users API](../../Integrating_to_Profinity/APIs/Reference/Users_API.md), the matching endpoints for integrators
