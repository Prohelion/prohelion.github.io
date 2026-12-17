---
title: Create a role
description: "Create a role, choose which permissions it holds, give it to a person, and decide which roles your site needs."
type: task
owner: Documentation
last_reviewed: 2026-10-28
---

# Create a role

Create a role when you want a person to do only what their job needs.
You need the **Security administration** permission and a licence that includes the **Profinity Server** feature.
Roles need that feature on every type of installation.

Refer to [Who can sign in, by installation type](../../Installation/Applying_a_Licence.md#who-can-sign-in) for what each installation signs in with.
You manage roles on the **Roles** tab of the **USERS & ROLES** page, which the **Users & Roles** pill on the **ADMIN** page opens.
It is the same page used to [create users](./Manage_Users.md).
[Roles and permissions](./Roles_and_Permissions.md) lists every permission and what it allows.

## Which roles to create

Profinity comes with one role, **Administrators**, which allows everything.
The default `admin` account holds it.
The default `admin` account exists only on some installations; refer to [Who can sign in, by installation type](../../Installation/Applying_a_Licence.md#who-can-sign-in).
Because it includes managing users and changing the system configuration, keep it for setting up a site and for emergencies.
Give everyone else a narrower role of your own.

Most sites need only a handful of roles, and the roles in the following table are a good place to start.
They are suggestions to build yourself, and none of them exists until you create it.

| Role | For people who | Select |
|------|----------------|-----------|
| **Viewer** | Watch the system but never change it | **View CAN data**, **View DBC definitions**, **View tags**, **View tag rules**, **View tag collections**, **View derived tags**, **View alerts**, **View charging** |
| **Operator** | Run a vehicle, bench, or pack each day | Everything in Viewer, plus **Allow component actions**, **Send CAN messages**, and **Control charging** |
| **Engineer** | Set up and tune a system | Everything in Operator, plus **Modify profiles**, **Modify components**, **Modify dashboards**, **View firmware**, **Modify firmware**, **Allow firmware actions**, **Modify tag rules**, **Modify tag collections**, and **Modify derived tags** |
| **User manager** | Look after accounts | **Security administration** only |
| **Site administrator** | Look after the installation | **System administration** only |

Keeping **User manager** and **Site administrator** to a single permission each means someone who looks after accounts and also runs the system holds two roles.
The alternative is one role that is much wider than either job needs.

Give each person the smallest role that lets them do their job and widen it when a real need appears.
A person who loses access they relied on notices straight away.
Nobody may ever notice a person who quietly holds too much access.

## Create the role

1. Select **ADMIN** in the side menu, then **Users & Roles**, and open the **Roles** tab.
2. Select **ADD ROLE**.
3. Enter a **Role name**, and a **Description** that says who the role is for, since that description is what the next administrator relies on.
4. Select each permission the role should include.
   The dialog groups the permissions under headings such as **Administration**, **Components**, **CAN & DBC**, and **Tags**.
5. Select **ADD ROLE** at the foot of the dialog.

<figure markdown>
![The Role settings dialog opened from ADD ROLE on the Roles tab, with the Role name and Description fields above permission checkboxes grouped under headings such as Administration, Components, CAN & DBC, Tags, Plugins, and Integrations](../../images/roles-tab-add-role.png)
<figcaption>Adding a role on the Roles tab</figcaption>
</figure>

Some permissions need another one to be useful, so Profinity selects the second one for you and locks it while the first remains selected.
Selecting **Send CAN messages**, for example, also selects **View CAN data**, because a person who can send messages needs to see the bus.
To clear the locked permission, clear the one that requires it.
The permissions that work this way have a note in the **What it allows** column of the [permission list](./Roles_and_Permissions.md#what-each-permission-allows).

The new role appears in the **Roles** tab.

## Give the role to a person

To give a person the role, or take it away, select their row on the **Users** tab.
Choose or clear the role under **Assigned roles**, and select **SAVE**.
[Giving a user the right access](./Manage_Users.md#giving-a-user-the-right-access) describes these steps in full.
The person's row now lists the role under **Assigned roles**.
You give a new user roles while you create the account, as described in [Creating a new user](./Manage_Users.md#creating-a-new-user).

!!! warning "When a role change applies"
    Changing someone's **Assigned roles** signs that person out, and they must sign in again.
    Changing what a role allows does not sign anyone out.
    Each person's current access token keeps the previous permissions until it expires, which is 120 minutes by default (refer to [Session policy](../System_Configuration/Security/Session_Policy.md)), or until the session refreshes.
    A permission that you remove therefore keeps working until then.
    To apply the change sooner, ask the person to sign out and sign in again.
    Make the change when nobody is part-way through something that matters, such as a firmware update or a logging session.

## Change or delete a role

To change a role later, open the **Roles** tab and select the role.
Before you delete a role, write down its name, description, and permissions, so you can create it again.
Refer to [Create the role](#create-the-role).

To delete a role, open it on the **Roles** tab, select **DELETE ROLE**, and confirm.
Profinity disables the button while users hold the role, so remove the role from each of those users first.
Profinity keeps the previous `security.yaml` as `security.yaml.bak` in the `config` folder of the [artefacts directory](../../Installation/Artifacts_Directory.md).
That backup still holds the deleted role until the next save of security settings replaces it.

To limit which roles can see a particular component or collection, refer to [Restrict a component or collection](Component_And_Collection_Security/Restrict_a_Component_or_Collection.md).

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| **DELETE ROLE** is disabled, or the delete fails with "Cannot delete a role that is assigned to users." | Users still hold the role under **Assigned roles** | Remove the role from each of those users and select **SAVE**, then select **DELETE ROLE** and confirm. |
| A permission checkbox is locked, and you cannot clear it | Another permission needs it, so it stays selected while that permission is selected | Clear the permission that requires it, then clear the locked permission. |
| A removed permission still works for a person who is signed in | Their current access token keeps the old permissions until it expires, 120 minutes by default, or the session refreshes | Ask the person to sign out and sign in again. |

