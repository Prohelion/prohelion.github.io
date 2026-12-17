---
title: Apply a licence
description: "Apply a Profinity licence file after installation, from the License page or by copying it into the licence folder, and check that it has taken effect."
type: task
owner: Documentation
last_reviewed: 2026-10-28
---

# Apply a licence

A new Profinity installation runs without a licence file.
An unlicensed Desktop installation is for personal, non-commercial use only.
A Linux, macOS, or Docker installation starts a one-time 14-day local trial with the Server features, as described in [Licensing](../Licensing.md).
The Windows service has no local trial, and serves the web interface to the local machine only until you apply a Server licence.
A commercial or evaluation licence from Prohelion removes those limits, and you apply it after installation in the same way on every platform.

You need three things:

- The **Security administration** permission, which you need to view or change the **License** page.
  On a Windows desktop installation the built-in account holds it.
  On Linux, macOS, and Docker, the `admin` account holds it through the **Administrators** role.
- The licence file, named `license.yaml`, which Prohelion signs for one installation and returns after receiving its fingerprint.
- Access to the machine that runs Profinity, or to its artefacts directory, when the instance has no network access.

## Who can sign in, by installation type {#who-can-sign-in}

What you can sign in with depends on the type of installation and its licence.

| Installation | Licence | Sign-in | Other machines can open the web interface |
|--------------|---------|---------|------|
| Windows desktop application | None, or a Desktop licence | The built-in desktop user signs in automatically, with no password and no `admin` account | No |
| Windows desktop application | Server licence | The desktop window still signs in automatically, and Profinity also creates the default `admin` account with the password `password`, which you must change at first sign-in | Yes, after a restart |
| Windows service | None, or a Desktop licence | No `admin` account, because user accounts need the Server feature, and the Windows service has no local trial | No, the service listens on this computer only |
| Linux, macOS, or Docker | None, during the 14-day local trial | `admin` with the password `password`, which you must change at first sign-in | Yes |
| Linux, macOS, or Docker | None, after the trial ends | `admin`, with the password you set | Yes, in restricted mode |
| Windows service, Linux, macOS, or Docker | Server licence | `admin` with the password `password` on a new installation, which you must change at first sign-in | Yes |

When the 14-day trial ends, the `admin` account stays and Profinity stays reachable on the same address in [restricted mode](../Licensing.md#when-a-licence-is-missing-or-has-expired).
In restricted mode, a user with the **Security administration** permission can sign in to apply a licence, read the logs, and change their own password.
Profinity refuses every other page and API request until you apply a licence with the Server feature.
User accounts and roles need the Server licensed feature, which the Server and Enterprise editions and the 14-day trial include.
Refer to [Licensing](../Licensing.md) for the trial and for what each edition includes.

## Apply a licence from the License page

1. Select **ADMIN** in the side menu, then **License**.
2. Copy the **Fingerprint** with the copy button beside it.
3. [Contact Prohelion](https://prohelion.com/contact/) for a licence, and send the fingerprint.
   The fingerprint identifies this installation.
   The Prohelion licensing team tells you what else it needs to issue a licence.
4. When Prohelion returns the `license.yaml` file, return to the **License** page, select **Update license file**, and choose the file.
5. Restart Profinity, using the restart steps for your platform in [Set a variable](./Environment_Variables.md#set-a-variable), if the licence adds features, in particular a Server licence.
   Profinity sets the address that the web interface listens on when it starts.

Profinity checks the file's signature, its expiry, and that its fingerprint matches this installation before it applies the file.
If any check fails, Profinity rejects the upload, and the existing licence, if there is one, stays in effect.
The fingerprint and the returned file can travel by any route, such as email from another computer, a USB drive, or a secure file copy.
The machine that runs Profinity does not need internet access.

## Apply a licence without the web interface

For Docker, Linux services, the Windows service, and scripted deployments, copy the file into the artefacts directory instead.
A Windows service with no Server licence can reach the **License** page only as a user with the **Security administration** permission, in restricted mode.
If no such user can sign in, this route is the only one.

1. Copy `license.yaml` into the `license` folder of the [artefacts directory](./Artifacts_Directory.md), so that the file ends up at `license/license.yaml`.
2. On Docker, place it in the mounted volume that holds the artefacts directory, so that it survives when you recreate the container.
3. Restart Profinity, using the restart steps for your platform in [Set a variable](./Environment_Variables.md#set-a-variable), if the licence adds features, or if the **License** page still shows the previous state.

The licence must belong to the installation's own fingerprint, in the same way as one uploaded from the page.
To read the fingerprint, open the **License** page from a browser on the same machine as a user with the **Security administration** permission, and select **Copy fingerprint**.
If no user can sign in, read the contents of `license/instance.id` in the artefacts folder instead.
No command-line option prints the fingerprint.
You can also refer to [the machine fingerprint](../Licensing.md#the-machine-fingerprint).

## Check that the licence has taken effect

Open **ADMIN**, then **License**, and check these three things:

- **State** reads `Valid`, or `Expiring` when 30 days or fewer remain before the licence expires.
- **Expires**, **Customer**, and **Edition** match the licence that Prohelion issued.
- The **Licensed features** and **Licensed component groups** tables show **Profinity Server** as licensed and available under **Licensed features**.

If the page still shows the previous state after you copied the file into the folder, restart Profinity and check again.
Removing licensed features restarts Profinity automatically, and so does applying a licence to a server installation that was in restricted mode.

## If the licence is rejected

| What you see | Cause | What to do |
|---|---|---|
| Profinity rejects the upload. | The file's signature, expiry, or fingerprint failed validation. | Check that the file is the unchanged `license.yaml` that Prohelion returned, and that its expiry date is in the future. |
| Profinity rejects the upload with the message "License is not valid for this instance." The file is not saved. | Prohelion issued the file for a different machine. | Send Prohelion the fingerprint shown on this installation, and apply the file that Prohelion issues for it. |
| `WrongInstance` as the **State** after you copy a `license.yaml` into the `license` folder, where the copy stays. | Prohelion issued the file for a different machine. | Send Prohelion the fingerprint shown on this installation, and apply the file that Prohelion issues for it. |
| `Expired` | The licence's expiry date has passed. | Ask Prohelion for a renewal, and apply it in the same way. A server installation stays reachable in [restricted mode](../Licensing.md#when-a-licence-is-missing-or-has-expired), so you can still sign in and upload it. |

A rejected upload never replaces a working licence, so it is safe to retry.
For editions, features, and the 14-day local trial, refer to [Licensing](../Licensing.md).
