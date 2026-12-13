---
title: Security
description: "Find the System Configuration Security tab pages for sign-in, passwords, two-factor, SCIM, SIEM, session lifetime, and login lockout."
type: index
owner: Documentation
last_reviewed: 2026-10-14
---

# Security

The **Security** tab of **System Configuration** holds the instance-wide authentication and access policy.
Its settings sit in groups, in the order **Sign-in**, **Authentication policy**, **Password policy**, **Session policy**, **Two-factor policy**, **SSO**, **SCIM provisioning**, and **SIEM export**.
A user needs the **System administration** permission to open the tab.

**Authentication policy** shows its settings while **Sign-in method** is **Local**, and **Two-factor policy** appears when **Enforce two-factor for local users** is on.
**SSO**, the single sign-on (SSO) group, and **SCIM provisioning** appear while **Sign-in method** is **Sso**.
The following table shows the page that covers each group, and its **Licensed feature** column shows the licence needed.

| Groups | Page | Licensed feature |
|--------|------|------------------|
| **Sign-in** and **SSO**, for the sign-in method, local login, and single sign-on | [SSO and sign-in method](SSO_and_Sign_In.md) | **Enterprise Security** for **Sso** |
| **Authentication policy** and **Two-factor policy**, for two-factor authentication and security-key sign-in | [Two-factor authentication](Two_Factor_Authentication/index.md) | **Two-Factor Authentication**; **Enterprise Security** for security keys |
| **Password policy**, for password rules for local users | [Password policy](Password_Policy.md) | None |
| **Session policy**, for session lifetime, idle timeout, concurrent sessions, and login lockout | [Session policy and login lockout](Session_Policy.md) | None |
| **SCIM provisioning** and **SIEM export**, for System for Cross-domain Identity Management (SCIM) provisioning and Security Information and Event Management (SIEM) export | [SCIM and SIEM](SCIM_and_SIEM.md) | **Enterprise Security** for SCIM |

Users enrol an authenticator, sign in with a code, and register a security key as described in [Sign in with two-factor authentication](Two_Factor_Authentication/Two_Factor_Sign_In.md), which needs the same licences as the two-factor settings.

Saving the tab restarts Profinity and interrupts active sessions, as described on the [System Configuration](../index.md) page.
