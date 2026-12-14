---
title: Create a collection
description: Create a group and a restricted collection of cell voltages in the collections editor, using a scope, a membership expression, and role-based security.
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# Create a collection

This procedure gives the engineers on Car 1 a collection of its cell voltages that nobody else can see.
Open the collections editor first, as described in [Tag collections](index.md#open-the-collections-editor), which lists the permissions it needs.
Choosing **Restricted** also needs the **Security administration** permission, as described under [Saving and security](index.md#saving-and-security).

1. Select **GROUP** to create a group called **Car 1**, with the **Scope** `Vehicles/Car1`.
2. With the group selected, select **COLLECTION**. Give the new collection the **Display name** **Cell voltages** and the **Scope** `Battery`.
3. In the **Expression** section, set its expression to `tag.Meta.Type == "dbc.signal" && tag.MatchesName("*Voltage") && tag.HasValue`.
4. In the **Security** section, set **Mode** to **Restricted**.
5. In **Allowed roles**, choose **Engineers** from the **Add role…** list.

The collection sits inside the group in the tree, and its **Security** section shows the allowed roles.

<figure markdown>
![The Editing Collections dialog with a collection named Cell voltages selected inside the group Car 1, and the Inspector showing its scope, its expression, and a Security section with Mode set to Restricted and Engineers listed under Allowed roles.](../../images/collection-group-restricted.png)
<figcaption>A restricted collection inside a group, shown with a different scope and expression</figcaption>
</figure>

When a collection or group takes its scope from the group above it, a small icon appears in front of its **Scope** field.
Hover over the icon, or tab to it, to see the full path and the group it comes from.
A scope that starts with `/` replaces the group's scope instead, so it has no icon.

To check it worked, open the collection picker in **Tag Explorer**.
The collection appears there under its display name, and it selects every cell voltage signal under `Vehicles/Car1/Battery`.

The editor generates the collection id itself (`Collection1`, `Collection2`, and so on).
The **Collection id** field is read-only, so the id is not taken from the name.
Rules refer to the collection by its id, not its display name.
The `cell_over_voltage` rule in [Complete rules.yaml example](../Rules/Rules_YAML_Example.md) uses the id shown in the editor.

You can also start a collection from the **Tag Explorer** context menu with **Create collection from tag(s)…**.
Refer to [Create collections, rules, and dashboard bindings from tags](../Create_Collections_Rules_and_Bindings_from_Tags.md) for the steps.
To start a rule, right-click a collection in the editor and choose **Create rule from collection…**.

Next, refer to [Tag rules](../Rules/index.md) to use the collection in a rule.
