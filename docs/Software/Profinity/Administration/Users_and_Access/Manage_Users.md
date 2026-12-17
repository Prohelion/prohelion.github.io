---
title: Managing users
description: "Create user accounts, give each person the roles they need, and find the password and two-factor settings that apply to them."
type: task
owner: Documentation
last_reviewed: 2026-10-14
---

# Managing users

Every person who signs in to Profinity through the Web or the API has a user account.
The **roles** assigned to the account decide what that person can see and do.
A role is a named set of permissions such as viewing tags, sending CAN messages, or editing profiles.

Setting up a new person means creating the account and choosing the role that matches their job.
[Roles and permissions](./Roles_and_Permissions.md) describes the roles and the permissions inside them.

You manage users from the **Users & Roles** pill on the **ADMIN** page.
It opens a page headed **USERS & ROLES**, with a **Users** tab and a **Roles** tab.
The page needs the **Security administration** permission and a Server licence.
Refer to [Who can sign in, by installation type](../../Installation/Applying_a_Licence.md#who-can-sign-in) for which installations use user accounts.

<figure markdown>
![The USERS & ROLES page on the Users tab, with the ADD USER button, a search box, and a table of users with NAME, ROLE, STATUS, and LAST LOGIN columns](../../images/users-and-groups-users-tab.png)
<figcaption>The Users tab of the USERS & ROLES page</figcaption>
</figure>

## Creating a new user

1. Select **ADMIN** in the side menu, then **Users & Roles**.
2. On the **Users** tab, select **ADD USER**.
3. Fill in the fields in the table that follows.
4. Optionally choose one or more roles under **Assigned roles**, then select **ADD USER**. Profinity confirms with the message "Successfully created the user".

| Field | Type | Description | Default |
|-------|----|-------------|---------|
| **Profinity username** | Text | A unique name for the account, up to 256 characters, using only letters, numbers, periods, hyphens, underscores, and `@`. Profinity rejects a name with any other character. | None |
| **Password** | Secret | The initial password for local sign-in, which must meet the [Password policy](../System_Configuration/Security/Password_Policy.md). When editing an existing user, leave it blank to keep the current password. | None |
| **Is the user currently enabled** | On or off | Only enabled users can sign in or use the API. Switching it off blocks a person's access without deleting the account. | On |
| **Service account** | On or off | Marks an account that exists for automation and signs in with a token instead of a password, as described in [Service accounts](./Service_Accounts.md). | Off |
| **Require password change on next login** | On or off | Makes the person choose their own password the first time they sign in. | Off |
| **Assigned roles** | Choice | The roles that decide what the user can do. | None |

<figure markdown>
![The Add user panel with the username, password, and Assigned roles fields](../../images/add_user.png)
<figcaption>New user creation form</figcaption>
</figure>

Sites that use single sign-on (SSO) create the user in the same way, then add an external identity link, as described in [SSO and sign-in method](../System_Configuration/Security/SSO_and_Sign_In.md).

## Giving a user the right access

Each user holds the combined permissions of all their roles.
Give each person one role that matches their job, and add a second role only when they have a second job.

Profinity provides a single built-in role, **Administrators**, which holds every permission.
Profinity assigns it to the default `admin` account.
An administrator creates every other role from the **Roles** tab to suit the site.
[Create a role](./Create_a_Role.md) explains how to build a role and suggests starting points, and [Roles and permissions](./Roles_and_Permissions.md) lists every permission.
Examples are a viewer role for people who only watch the system and a role for people who run it each day.

Because **Administrators** includes managing users and changing the system configuration, keep it for initial setup and emergencies.
Named individuals use narrower roles the rest of the time.

To change the access of an existing user, select the user's row on the **Users** tab to open their settings dialog, edit **Assigned roles**, then select **SAVE**. Profinity confirms with the message "Successfully updated the user".

!!! warning "Changing roles signs people out"
    Changing a user's **Assigned roles** ends that user's active sessions, and they must sign in again.
    Make the change when the person is not part-way through a task.

The same dialog contains a **User Actions** tab for the administrator tasks in the following table.

| Task | Where to find it |
|------|------------------|
| Require a user to choose a new password, and sign out their sessions | **User Actions** tab, then **Reset Password**. Refer to [MFA account management](./MFA_Account_Management.md) |
| Clear a user's authenticator so they enrol again | **User Actions** tab, then **Reset MFA**. Refer to [MFA account management](./MFA_Account_Management.md) |
| Create or view an API token for a service account | **User Actions** tab, then **Generate Token** or **View Token**. Refer to [Service accounts](./Service_Accounts.md) |
| Link a user to an identity provider account | **User Actions** tab, in **External identities (SSO)**. Refer to [SSO and sign-in method](../System_Configuration/Security/SSO_and_Sign_In.md#linking-sso-users-to-profinity-accounts) |

## Disabling a user

To stop a person signing in without deleting their account:

1. Open the user's settings dialog.
2. Switch off **Is the user currently enabled**.
3. Select **Save**. Profinity shows 'Successfully updated the user'.

Switching off **Is the user currently enabled** and saving signs the user out of open sessions and stops new sign-ins.
You do not need **Reset Password** for this.
Changing the user's **Assigned roles** has the same effect.

## Password and sign-in rules

The [Password policy](../System_Configuration/Security/Password_Policy.md) sets password length, age, and complexity for the whole site.
[Two-factor authentication](../System_Configuration/Security/Two_Factor_Authentication/index.md) describes how to enable the second sign-in step and what users see.
[Session policy and login lockout](../System_Configuration/Security/Session_Policy.md) covers how long a sign-in lasts and when repeated failures lock a user out.

## After creating a user

If the user signs in locally, share the sign-in details securely and enable **Require password change on next login**.
The person then chooses their own password the first time.

Sign in as the new user, or ask them, to confirm that the side menu shows the entries expected for their roles.
A missing entry almost always means a missing permission.
The table in [Roles and permissions](./Roles_and_Permissions.md#when-a-person-cannot-see-something) shows which permission to check.

!!! warning "Change the default administrator password"
    Where an installation has the default `admin` account, its password is `password`, and the first sign-in forces a password change.
    Choose a strong password at that point, and follow your organisation's policies when creating and sharing credentials.
    Refer to [Who can sign in, by installation type](../../Installation/Applying_a_Licence.md#who-can-sign-in) to check whether your installation has the account.

## Related documentation

- [Security guide](../../Installation/Security.md)
- [Kiosk Mode](../Kiosk_Mode.md)

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| "Username may only contain letters, numbers, periods, hyphens, underscores, and @" | The **Profinity username** contains a character that is not allowed | Change the name so that it uses only the allowed characters, then select **Save**. |
| "User account is disabled. Please contact an administrator." | **Is the user currently enabled** is switched off for the account | Open the user's settings dialog, switch on **Is the user currently enabled**, and select **Save**. |
| The person sees fewer entries in the side menu than expected | The account lacks a permission that the entry needs | Check the permission in [Roles and permissions](./Roles_and_Permissions.md#when-a-person-cannot-see-something), then add it to a role the user holds. |

