---
title: Themes and branding
description: "Apply your own colours, logos, and application title to the Profinity web client by uploading a theme pack in System Configuration."
type: task
owner: Documentation
last_reviewed: 2026-12-05
---

# Themes and branding

A theme gives the Profinity web client your own colours, logos, and application title.
You apply one by uploading a theme pack on the **Themes** tab of [System Configuration](../../Administration/System_Configuration/index.md).
A theme pack is a `.zip` file that holds a `theme.yaml` file and the logo files it names.

[Download the example theme :material-download:](example_theme.zip){ .md-button }

The example pack rebrands Profinity for a fictional company called Acme Monitor.
It holds `theme.yaml`, `acme-logo.svg`, `acme-login.svg`, and `acme-favicon.svg`, and you can upload it as it stands to try a theme.

!!! info "Themes need a licence, and distributing a themed Profinity needs an agreement"
    The Desktop, Server, and Enterprise editions include themes and branding.
    An unlicensed instance keeps its theme files but shows the default Profinity appearance.
    You can change the theme for your own use with a licensed instance.
    To distribute a themed Profinity, you need a licence agreement with Prohelion, so contact Prohelion before you ship.

## Upload a theme pack

**System Configuration** shows the **Themes** tab when the licence includes themes, and changing the theme needs the **System administration** permission described in [Roles and permissions](../../Administration/Users_and_Access/Roles_and_Permissions.md).
Uploading a pack replaces the running theme.
Profinity keeps the previous theme as a backup, and you can save your own copy first with **Download current theme**.

1. Select **ADMIN** in the side menu, then select **System Configuration**.
2. Select the **Themes** tab.
3. Optional: Select **Download current theme** to save the running theme as `theme-pack.zip`.
4. Select **Upload theme pack** and choose your `.zip` file.
   Profinity checks the pack and applies it at once, with no restart.
5. Check the page behind the dialog.
   It shows the new colours and logos at once.
   Any other browser window that is already open shows them after you reload it.

<figure markdown>
![The Themes tab of System Configuration, with the Upload theme pack, Download current theme, and Restore stock theme buttons, each beside a line that says what it does](../../images/themes-tab.png)
<figcaption>The Themes tab of System Configuration</figcaption>
</figure>

If Profinity refuses the pack, a message gives the reason and the running theme stays in place.
Match the message to a fix in [Theme pack rules](#theme-pack-rules), correct the pack, and upload it again.

## Download or restore the theme

**Download current theme** saves the running theme as `theme-pack.zip`, holding `theme.yaml` and the logo files it names.
To change the theme, unzip the pack, edit the files, zip them again, and upload the result.
An instance on the stock theme has nothing to download, and Profinity says so.

**Restore stock theme** asks you to confirm, then removes the custom theme and returns Profinity to its standard look, also with no restart.

Each upload and each restore first copies the running theme to the `themes.bak` folder of the [artefacts directory](../../Installation/Artifacts_Directory.md), in place of the copy made last time.
Profinity keeps one backup only, so a second upload replaces the backup of the first.
To go back to the backed-up theme, zip its `theme.yaml` with the logo files from its `assets` folder, all at the top level, and upload that pack.

Profinity records each upload and restore as a [security audit event](../../Administration/System_Configuration/Security/SCIM_and_SIEM.md#event-format), `ThemePackApplied` or `ThemePackRestored`, with the name of the user who made the change.

## Theme pack rules

Put `theme.yaml` and the logo, sign-in logo, and favicon files it names at the top level of the zip, with no folders.
Select the files themselves when you create the zip, because zipping the folder that holds them puts every file inside a folder.
The pack holds exactly the files `theme.yaml` names, and Profinity refuses any other file.
Each logo file has one of the extensions `.svg`, `.png`, `.jpg`, `.jpeg`, `.gif`, `.webp`, or `.ico`.
A pack holds at most 20 files and 10 MB once unpacked.

!!! warning "Upload theme packs only from a source you trust"
    Profinity serves a Scalable Vector Graphics (SVG) logo exactly as it is in the pack, to every user of the web client.
    Check where a pack came from before you upload it.

A refused upload shows one of these messages:

| What you see | Cause | What to do |
|---|---|---|
| "The file is not a zip archive" or "The zip archive is damaged" | The file is another format, or the zip is incomplete. | Create the zip again and upload the new file. |
| "is in a folder or outside the pack" | The zip holds a folder, often from zipping the folder in place of its files. | Zip the files themselves so that they sit at the top level. |
| "The pack has no theme.yaml at the top level" | `theme.yaml` is missing, or has another name. | Add `theme.yaml` beside the logo files. |
| "theme.yaml cannot be used" | `theme.yaml` has an error, such as an unknown key or a colour that is not a hex value. The message names the problem. | Correct `theme.yaml` against [The theme.yaml file](#the-themeyaml-file). |
| "theme.yaml names ..., but the pack does not contain it" | A logo named in `theme.yaml` is missing from the zip, or its name differs in case or spelling. | Add the file, or correct its name in `theme.yaml`. |
| "is in the pack, but theme.yaml does not use it" | The zip holds a file `theme.yaml` does not name. | Remove the file, or name it in `theme.yaml`. |
| "cannot be used" with "unsupported extension" | A logo file has an extension Profinity does not serve. | Save the logo as one of the listed formats. |
| "appears twice in the pack" | Two files in the zip have the same name. | Keep one copy. |
| "A theme pack holds at most 20 files", "larger than 10 MB", or "must not exceed 10 MB" | The pack is over a limit. | Remove files `theme.yaml` does not name, and reduce the size of large logos. |

## The theme.yaml file

`theme.yaml` holds a `version` plus three optional groups.
Every group and key is optional, so include only what you want to change.

| Group | Keys | What they set |
|-------|------|---------------|
| `app` | `title` | The application title shown by the web client. Set it to an empty value (`title: ""`) to show no title text, for example when your logo already includes the name. |
| `colors` | `navBackground`, `navForeground`, `primary`, `secondary`, `success`, `warning`, `error` | Navigation fill and foreground, the accent, the secondary colour, and the success, warning, and error colours used by status and charts. |
| `assets` | `logo`, `loginLogo`, `favicon` | The main logo, the logo on the sign-in page, and the browser tab icon. |

Each asset is a single file name, such as `acme-logo.svg`, with no folder.
In a theme pack the file sits beside `theme.yaml`, and on the Profinity host it sits in the `assets` folder described in [Set the theme on the host](#set-the-theme-on-the-host).

Colours are hex values in the six-digit form such as `"#E07A3F"`.
Profinity expands the three-digit form, such as `"#abc"`, to `"#AABBCC"`.
The eight-digit form with transparency, such as `"#E07A3F80"`, is also accepted, but the lighter and darker shades that Profinity calculates from it are solid.
A key you leave out keeps its built-in colour.

`navForeground` colours the text and the icons on navigation surfaces, including the title bar and dialog bars that use the navigation colour.
`primary` colours accent controls such as focus rings, links, and selection.
`success`, `warning`, and `error` colour the status lamps, badges, and chart series that already use those colours.
Information banners stay the built-in blue.

Profinity calculates the other shades it needs, such as lighter and darker variants and the text colour on a status colour, from the colours you set.
They are not keys in `theme.yaml`.

Profinity checks that the theme stays readable.
It logs a warning in the [Logs](../../Administration/Logs_Config.md) when text would fall below a contrast ratio of 4.5:1, the usual minimum for readable text.
This happens in two cases:

- `navForeground` is too close to `navBackground`.
- A `primary`, `success`, `warning`, or `error` colour is too pale to read against white.

The theme is still applied, and choosing a darker or higher-contrast colour clears the warning.

## Example theme.yaml

This is the `theme.yaml` in the example pack.

```yaml
version: "2.3"

app:
  title: Acme Monitor

colors:
  navBackground: "#0F5257"
  navForeground: "#FFFFFF"
  primary: "#E07A3F"
  secondary: "#4F6D7A"
  success: "#4CAF7A"
  warning: "#E9B44C"
  error: "#D1495B"

assets:
  logo: acme-logo.svg
  loginLogo: acme-login.svg
  favicon: acme-favicon.svg
```

<figure markdown>
![A WaveSculptor22 dashboard with the example theme applied: the side menu, title bar, and More Details bar in the theme's teal, and the theme's logo at the top of the side menu](../../images/themed-ui.png)
<figcaption>A dashboard with the example theme applied</figcaption>
</figure>

## Set the theme on the host

A system set up by script or from a prepared image can carry its theme as files on the Profinity host instead.
Profinity keeps the running theme in the `themes` folder of the artefacts directory, with `theme.yaml` at the top and the logo files in its `assets` folder.
This is the same place an uploaded pack goes, so the two routes change the same theme.

Profinity reads `theme.yaml` again whenever the file changes, so an edit on the host applies with no restart.
A missing `theme.yaml` leaves the built-in theme in place.
Profinity reports a `theme.yaml` with errors in the Logs, and uses the built-in theme until you fix the file.
A later upload or restore deletes any logo file in `assets` that the new theme does not name, after copying it to the backup.

The settings that control the rest of the system are in [System Configuration](../../Administration/System_Configuration/index.md).
