---
title: Service accounts
description: "Create service accounts for integrations and MCP clients that sign in with an API token, and choose how long each token lasts."
type: task
owner: Documentation
last_reviewed: 2026-11-11
---

# Service accounts

Create a service account so that an integration or a Model Context Protocol (MCP) client signs in with an API token instead of a password.
A service account is a user record for automation rather than a person, and its token is its only credential.

The token lasts for the account's **Token lifetime**, which is 30 days, 90 days, 365 days, or Never.
Generating a new token ends the old one at once.
Turning the account off ends its token for good, so after you turn it on again, generate a new token.
Changing the account's roles keeps the same token, and the account's permissions follow its current roles.

You need the **Security administration** permission and the **Profinity Server** licensed feature, which **Users & Groups** uses.
MCP access also needs the Profinity AI licensed feature, which the Server and Enterprise editions include.
Refer to [Licensing](../../Licensing.md).

Treat the token like a password: store it in a secrets manager, and give the account only the permissions its integration needs.

## Create a service account

Turning an existing account into a service account removes its password when you save.

1. Select **ADMIN** in the side menu, then **Users & Groups**.
2. Select **Add user**, or select the row of an existing automation user.
3. Turn on **Service account**. Profinity hides **Password** and **Require password change on next login**, because a service account has no password.
4. Under **Token lifetime**, choose how long each token lasts, as described in [Choose how long a token lasts](#choose-how-long-a-token-lasts).
5. Under **Assigned roles**, choose the roles the account needs, as described in [Choose the permissions](#choose-the-permissions).
6. Select **ADD USER** for a new account, or **SAVE** for an existing one. The account appears in the user list.
7. Select the account's row, then select the **User Actions** tab.
8. Select **Generate Token**, then confirm. The **Service account token** dialog shows the token in the **Token** box.
9. Select **Copy**, which reads **Copied** for a moment, and store the token in a secrets manager.
10. Select **Close**.

<figure markdown>
![The Service Account Token dialog over the User Actions tab, with the token in a read-only Token box, a Copy button beside the Token label and a Close button](../../images/service-account-token-dialog.png)
<figcaption>The Service Account Token dialog</figcaption>
</figure>

To check the token, send it to Profinity from the computer that runs the integration, replacing `<token>` with the token:

```bash
curl -H "Authorization: Bearer <token>" http://localhost:18080/api/v2/Users/Refresh
```

The response has status `200` and returns the same token, with no `refreshToken`, as the [Users API](../../Integrating_to_Profinity/APIs/Reference/Users_API.md) describes.
For an instance on another computer, use its address, as described in [Profinity Web](../System_Configuration/Profinity_Web.md).

On an account that already has a token, **View Token** shows the current token again.
Its description on the **User Actions** tab says when the token was issued and when it expires.

## Replace a token

!!! danger "Generating a token stops the old one at once"
    **Generate Token** issues a new token, and every integration that uses the old one fails until you give it the new one.
    Copy the current token with **View Token** first if you need it, and update each integration straight after you generate the new token.

To replace a token, select **Generate Token** on the account's **User Actions** tab, then update each integration with the new token.
The account keeps its roles and its access.

## Choose how long a token lasts

**Token lifetime** sets how long a token lasts from the moment you select **Generate Token**.
The choices are 30 days, 90 days, 365 days, and Never, and Never is the default.
A change to **Token lifetime** applies to the next token you generate, and the current token keeps its expiry.

A shorter lifetime limits how long a leaked token stays useful, and an administrator has to replace the token before it expires.
Profinity refuses every request that uses an expired token, with a message that gives the date it expired.
The integration starts working again once you generate a new token and give it to the integration.

The **Users** tab of the **USERS & ROLES** page, which the **Users & Groups** pill on the **ADMIN** page opens, shows each service account's token status in its **STATUS** column, such as "Token expires 2 Mar 2027" or "Token never expires".
On the account's **User Actions** tab, the **View Token** description gives the date and time the token was issued and when it expires.

Profinity records a security audit event 14 days before a token expires and another when it expires.
A Security Information and Event Management (SIEM) system that receives the security log can warn you in time, as described in [SCIM and SIEM](../System_Configuration/Security/SCIM_and_SIEM.md).

## Choose the permissions

A service account takes roles in the same way as a person's account.

| Use | Permissions |
|---|---|
| Read-only monitoring | A role that holds view permissions only, as suggested in [Create a role](Create_a_Role.md#which-roles-to-create) |
| Tag and query automation | **View tags**, and any other view permission the integration reads |
| MCP client | **MCP integration**, **View tags**, and **View alerts**. The **Profinity AI** permission includes **MCP integration**, and the default **Administrators** role holds both. |

Restricted components and collections apply to a service account in the same way as to any user, as described in [Component and collection security](./Component_And_Collection_Security/index.md).

## Use the token

Send the token in an `Authorization: Bearer <token>` header on every `/api/v2` request, as described in [Authenticate to the Profinity REST API](../../Integrating_to_Profinity/APIs/API_Authentication.md).
For an MCP client, refer to [Prepare Profinity for an MCP client](../../Profinity_AI/MCP_Server/Prepare_Profinity.md).

## Run an AI Technician {#run-an-ai-technician}

An [AI Technician](../../Profinity_AI/AI_Technicians/index.md) runs as the user named in its **Run as** setting, and a service account is the usual choice, because its roles can be limited to reading.
Give the account a role with **MCP integration**, **View tags**, **View alerts**, and **View tag rules**, and with no permission that changes anything.
The technician then sees only the components and collections that the account can see.

Each round signs in with its own session, so the account's token is not used, and **Generate Token** has no effect on the technician.
The session lasts for the technician's **Round timeout (seconds)** plus two minutes from the start of the round, and then expires.

## Revoke access

To stop the account signing in, turn off **Is the user currently enabled** for the account on the **Users** tab of the **USERS & ROLES** page, and select **SAVE**.
Profinity then refuses every request with its token, and an AI Technician that runs as the account stops, recording a `blocked` [finding](../../Profinity_AI/AI_Technicians/AI_Technician.md#findings-tags) on each round.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| "Service account token is no longer valid. Please log in again or request a new token from an administrator." on requests that worked before | Someone selected **Generate Token** on the account, so the old token stopped working. | Select **View Token** on the account's **User Actions** tab, copy the current token, and update the integration with it. |
| "Service account token expired on 2 Mar 2027 09:30 UTC. Ask an administrator to generate a new token." | The token reached the end of the account's **Token lifetime**. | Select **Generate Token** on the account's **User Actions** tab, copy the new token, and update the integration with it. |
| "This is a service account and cannot log in with a password." on the sign-in page | Someone tried to sign in to Profinity as the service account. A service account has no password. | Sign in with a person's account. The integration uses the account's token instead. |
| "User account is disabled. Please contact an administrator." | The account is disabled. | Turn on **Is the user currently enabled** for the account on the **Users** tab of the **USERS & ROLES** page, and select **SAVE**. |
| The AI Technician's `Outcome` findings tag reads `blocked` after every round | The account named in **Run as** is disabled. | Enable the account on the **Users** tab of the **USERS & ROLES** page. |

To manage the other accounts on the instance, refer to [Managing users](Manage_Users.md).
