---
title: Create a user
description: "Create a Profinity user, set an initial password and assign roles so the person can sign in with the access they need."
type: task
owner: Documentation
last_reviewed: 2026-10-14
---

# Create a user

Create a user account for each person who signs in to Profinity, and give it the roles that match their job.
You need the **Security administration** permission and the **Profinity Server** licensed feature, which shows **Users & Groups** on the **ADMIN** page and comes with the editions listed in [Licensing](../Licensing.md#features-by-edition).

1. If the person needs a role other than **Administrators**, create it first by following [Create a role](../Administration/Users_and_Access/Create_a_Role.md).
   Only **Administrators** exists on a new installation.
2. Select **ADMIN > Users & Groups**, then **Add user**, and give the account a username, an initial password, and its roles under **Assigned roles**, as described in [Creating a new user](../Administration/Users_and_Access/Manage_Users.md#creating-a-new-user).

To check that it worked, select **LOGOUT** in the menu, then sign in as the new user with the initial password.
The new user sees only the pages their roles allow.
If you are not sure which roles to assign, refer to [Choose roles](#choose-roles) first.

## Choose roles

A user can only do what their roles allow, so give each person the smallest set of roles that lets them do their job.
The default **Administrators** role includes every permission, so assigning it gives that person the access of every other role.
Keep it for the few people who manage the installation.

[Create a role](../Administration/Users_and_Access/Create_a_Role.md) suggests Viewer, Operator, and Engineer roles to start from and explains how to build them.
[Roles and permissions](../Administration/Users_and_Access/Roles_and_Permissions.md) lists every permission.

To manage existing accounts, refer to [Managing users](../Administration/Users_and_Access/Manage_Users.md), which covers password resets and service accounts.
A service account is an account for automation that signs in with a token instead of a password.
You turn it on with the **Service account** setting in the **Add user** panel, as described in [Service accounts](../Administration/Users_and_Access/Service_Accounts.md).
