---
title: Two-factor authentication
description: "Look up the two-factor authentication policy settings, their defaults and ranges, the licence each needs, and the security-key sign-in setting."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Two-factor authentication

Profinity supports two-factor authentication (2FA) for **local** users when the site **Sign-in method** is **Local**.
The sign-in screens and related pages also call it multi-factor authentication (MFA).
As well as the password, a user enters a six-digit time-based one-time password (TOTP) from an authenticator app.

The policy is site-wide.
You set it on the **Security** tab of **System Configuration**, which needs the **System administration** permission.
Users who sign in through single sign-on (SSO) rely on their identity provider for multi-factor authentication, as described in [SSO and sign-in method](../SSO_and_Sign_In.md).

!!! info "Licence required"
    Two-factor authentication requires the **Two-Factor Authentication** licensed feature, included in the **Server** and **Enterprise** editions.
    Without the **Two-Factor Authentication** licensed feature, Profinity switches **Enforce two-factor for local users** off when it starts, and the setting stays off.
    Refer to [Licensing](../../../../Licensing.md) for what each edition includes.

## Two-factor policy settings

Switching on **Enforce two-factor for local users** requires every local user to enrol an authenticator before signing in.
It also makes the **Two-factor policy** group appear.
The group holds the settings in the following table.

| Setting | Type | Default | Range | Description |
|---------|----|---------|-------|-------------|
| **Enforce two-factor for local users** | On or off | Off | On or off | Every local user must enrol a TOTP authenticator. |
| **Require recovery codes during enrollment** | On or off | On | On or off | Users must confirm that they have saved their recovery codes before setup completes. |
| **Allow remember this device** | On or off | Off | On or off | Shows **Remember this device** on the sign-in step, so that a user can skip the second factor on that browser until the duration ends. |
| **Remember device duration (days)** | Whole number | 10 | 1 to 90 | How long a trusted browser skips the second factor. The setting appears only when **Allow remember this device** is on. |

Saving the tab restarts Profinity and interrupts active sessions.

## Security-key sign-in

!!! note "Licence required"
    Security-key sign-in requires the **Enterprise Security** licensed feature, included in the **Enterprise** edition only.
    Without it, Profinity switches **Allow security-key sign-in** off when it starts.

Switching on **Allow security-key sign-in** lets local users register a security key and use it instead of a password.
It is available when **Sign-in method** is **Local**.
A security key is a hardware device that follows the FIDO2 standard.
Browsers talk to it through the Web Authentication (WebAuthn) standard.

The setting is off by default and does not require keys for all users.
Users who do not register a key keep signing in with their password.

Security keys need **Enforce two-factor for local users** switched on.
Users register a key and sign in with it as described in [Sign in with two-factor authentication](./Two_Factor_Sign_In.md).

## Related pages

Refer to [Password policy](../Password_Policy.md) for the password rules that apply to local users.
