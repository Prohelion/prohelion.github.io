---
title: Security guide
description: "Implement essential security controls for Profinity production deployments including HTTPS, user accounts, scripting, and kiosk mode."
type: concept
owner: Documentation
last_reviewed: 2026-10-28
---

# Security guide

Profinity controls and monitors critical hardware, including industrial equipment, battery management systems, motor controllers, and charging systems.
Treat security as a priority throughout deployment.
A weak configuration can damage equipment, create a safety hazard, or stop the system.

This guide covers the security controls that matter when deploying and operating Profinity, and links to the pages for each feature.

## Security areas

Profinity V2 provides control over critical industrial, automotive, and energy systems.
Securing it involves six areas.

[HTTPS](#https-configuration) protects the network path, [Docker](#docker-security) settings isolate the container, and the [security files and keys](#protect-the-security-files-and-keys) hold the secrets.
[Scripting](#scripting-security) controls what code runs with Profinity's privileges, [user accounts](#user-account-security) limit who can do what, and [Kiosk Mode](#kiosk-mode-security) controls unattended displays.
The [checklist](#production-deployment-checklist) at the end summarises the steps for a production deployment.

## HTTPS configuration

HTTPS is on by default, but Profinity also listens on HTTP.
When you access Profinity over a network, turn on **Redirect all HTTP traffic to HTTPS** so that all communication uses HTTPS.
Without it, an attacker can intercept usernames, passwords, API tokens, and system data.

Profinity supports HTTPS configuration through the [Profinity Web](../Administration/System_Configuration/Profinity_Web.md#https-certificates) settings.
Use a certificate from the Windows Certificate Store for a Windows deployment, or a `.pfx` or `.p12` certificate file for a cross-platform deployment.

For production, turn on **Redirect all HTTP traffic to HTTPS** so that every connection uses encryption.
Use certificates from a trusted Certificate Authority (CA), and plan certificate renewal so that an expiry does not interrupt the service.
Bind HTTP to localhost only, with the **IP address for HTTP** setting on the [Profinity Web](../Administration/System_Configuration/Profinity_Web.md) page, and require HTTPS for remote access.
This keeps credentials off the network.

[Profinity Mobile](../Mobile/index.md) connects over the local network, so keep the HTTPS port reachable from the networks that phones use.
For the certificate steps, refer to [Profinity Web](../Administration/System_Configuration/Profinity_Web.md#https-certificates).

## Docker security

The Profinity image runs as the non-root `app` user, so a container already runs without root privileges.
Keep it that way, and make sure the host directory mounted at `/var/lib/prohelion/profinity` is one that user can write to.
Set CPU and memory limits on the container to prevent resource exhaustion.
Use Docker networks to isolate Profinity from other services, and use only official Profinity images from Prohelion repositories.

Apply these controls:

- Give mounted volumes that hold profiles, configurations, or logs file system permissions that match their sensitivity.
- Keep the `config` folder writable.
  Profinity saves `config.yaml` and `security.yaml` when settings, users, or roles change.
- Encrypt backups of sensitive data and keep them in a secured location.
- Publish only the ports you need to the host, and restrict access to them with a host firewall.
- Place a reverse proxy in front of Profinity for production deployments.

For deployment details, refer to [Install Profinity with Docker](./Docker/index.md).

## Protect the security files and keys

`security.yaml` in the `config/` folder of the [artefacts directory](./Artifacts_Directory.md) holds users, roles, two-factor secrets, and the keys that sign sessions and encrypt secrets.
Restrict read access to that folder to the account that runs Profinity.
Include `security.yaml` in encrypted backups, and never commit a file that contains real keys to source control.

In a Docker container, Profinity writes `security.yaml` and its keys to the container's own storage when `PROFINITY_HOME` does not match a mounted volume.
Replacing the image then regenerates the keys and resets Profinity to the default administrator account.
To avoid this, mount a volume at the default artefacts directory, `/var/lib/prohelion/profinity`, and do not set `PROFINITY_HOME` for a normal installation.

## Scripting security

Profinity scripts execute with the same security permissions as Profinity itself.
A script can:

- Access all system resources available to Profinity.
- Send and receive CAN bus messages.
- Modify system configuration.
- Control connected hardware, including batteries, chargers, and motor controllers.

Scripting is switched off by default.
An administrator turns it on under **ADMIN > System Configuration**, with **Enable C# scripting**, **Enable Python scripting**, or **Enable Lua scripting** for each language to allow.
The setting is available only when the licence includes the **Scripting** feature, which the Desktop, Server, and Enterprise editions include.
An unlicensed instance does not include scripting.

Enable it only when the use case needs it, and review script code before deployment, especially scripts from external sources.
Keep production scripts under version control with a review process, and audit active scripts regularly.
When Profinity runs as a service, give it the minimum operating system permissions it needs.

Document each script and its purpose for security reviews.
For the scripting pages, refer to [Profinity Scripting](../Developing_with_Profinity/Scripting/index.md).

## User account security

### Default credentials

!!! danger "Change default credentials immediately"
    The default administrator account signs in with the username `admin` and the password `password`, and Profinity asks for a new password at the first sign-in.
    Which installations create this account depends on the installation type and licence, as set out in [Who can sign in, by installation type](./Applying_a_Licence.md#who-can-sign-in).
    Leaving the default credentials active exposes the system to unauthorised access.

### User account practices

Create an account for each person or system that needs access instead of sharing the administrator account.
Enforce a password policy that suits the organisation, as described in [Password policy](../Administration/System_Configuration/Security/Password_Policy.md).
Rotate passwords on production systems, and disable or remove accounts that are no longer needed.
Creating user accounts and roles needs the **Profinity Server** feature.

### Sign-in, two-factor, and session controls

Profinity offers these sign-in and session controls:

- A site sign-in method, either Local or single sign-on (SSO)
- Two-factor authentication for local users
- A password policy and a session policy
- Security Information and Event Management (SIEM) export
- Service accounts with long-lived tokens

Two-factor authentication needs the Server or Enterprise edition.
SSO and System for Cross-domain Identity Management (SCIM) need the Enterprise edition.
Refer to [SSO and sign-in method](../Administration/System_Configuration/Security/SSO_and_Sign_In.md), [Two-factor authentication](../Administration/System_Configuration/Security/Two_Factor_Authentication/index.md), [SCIM and SIEM](../Administration/System_Configuration/Security/SCIM_and_SIEM.md), and [Service accounts](../Administration/Users_and_Access/Service_Accounts.md).

### Security roles

Profinity grants permissions only through roles, and each user holds one or more roles, as described in [Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md).
Assign users only the permissions their work needs.

Give monitoring accounts read-only roles for dashboards and the Tag Explorer, and use individual administrator accounts.
Review accounts and role assignments periodically.

The **Send CAN messages** permission lets a user inject CAN frames onto the bus, so assign it only to trusted users.
Refer to [Managing users](../Administration/Users_and_Access/Manage_Users.md) for user management.

## Kiosk Mode security

Anyone at a kiosk display acts as the kiosk user, so choose a dedicated user with view permissions only, as described in [Kiosk Mode](../Administration/Kiosk_Mode.md#choosing-the-kiosk-user).
Monitor kiosk access through the `SECURITY|` login entries in the Profinity logs.
Secure the device physically, because Kiosk Mode bypasses the login page.
In production, isolate it on its own network segment.

## Production deployment checklist

Before deploying Profinity in a production environment:

- [ ] Change the default administrator password.
- [ ] Configure HTTPS with valid certificates and turn on the HTTPS redirect.
- [ ] Create individual user accounts and assign minimum permissions.
- [ ] Apply a licence with the Profinity Server feature if you need remote access, users, or roles.
- [ ] Restrict read access to `security.yaml` and encrypt backups of it.
- [ ] Review and audit all active scripts, and disable scripting unless you need it.
- [ ] Configure firewall rules to restrict access to Profinity ports.
- [ ] Review the logs on a schedule and forward them to your monitoring system.
- [ ] Back up configurations and profiles on a schedule, and test a restore.
- [ ] Write down the security configuration and who may change it.
- [ ] If using Docker, mount a volume at `/var/lib/prohelion/profinity` and follow the [Docker security](#docker-security) guidance.
- [ ] Review Kiosk Mode and disable it unless you need it.

## Related documentation

- [System Configuration](../Administration/System_Configuration/index.md): HTTPS and security settings.
- [Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md): roles and permissions in 2.3.
- [SSO and sign-in method](../Administration/System_Configuration/Security/SSO_and_Sign_In.md): Local and SSO sign-in.
- [Two-factor authentication](../Administration/System_Configuration/Security/Two_Factor_Authentication/index.md): two-factor policy.
- [Managing users](../Administration/Users_and_Access/Manage_Users.md): user accounts and role assignment.
- [Kiosk Mode](../Administration/Kiosk_Mode.md): Kiosk Mode configuration and security.
- [Profinity Scripting](../Developing_with_Profinity/Scripting/index.md): scripting security considerations.
- [Install Profinity with Docker](./Docker/index.md): Docker deployment.

Next, [configure HTTPS](../Administration/System_Configuration/Profinity_Web.md#https-certificates) in the Profinity Web settings.
