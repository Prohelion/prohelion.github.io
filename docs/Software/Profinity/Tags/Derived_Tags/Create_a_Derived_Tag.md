---
title: Create a derived tag
description: Create an expression-based derived tag that converts speed from mph to km/h, grouped under a vehicle, in the derived tags editor.
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# Create a derived tag

This procedure creates a derived tag that converts a vehicle's speed from mph to km/h, grouped under that vehicle.
Open the derived tags editor first, as described in [Derived tags](index.md#open-the-derived-tags-editor). Opening it needs **View tag collections**, and saving needs **Modify tag collections**.
Before you save, the source tag must already exist in the profile, or be a derived tag defined earlier in the same derived tags file.
That file is the one named by the **Derived tags YAML file (optional)** setting in the **Tags** category. Saving fails otherwise, and the message names the missing tag.

1. Select **Group**. Give it the **Display name** **Vehicle unit conversions** and the **Mount path** `Vehicles/Car1`.
2. Inside it, select **Derived tag** and set its **Mount path** to `SpeedKmh`. Because the path is relative, it mounts beneath the group's mount path.
3. Select **Add dependency** and add a dependency with the alias `a` that points at the tag `Vehicles/Car1/SpeedMph`.
4. Set **Expression** to `a.Value * 1.60934`.

A small icon in front of a **Mount path** field means the path starts from the mount path of a group above it.
Hover over the icon, or tab to it, to see the full path and the group it comes from.
A mount path that starts with `/` replaces the group's path, so it has no icon.

Save the derived tags.
The editor shows "Derived tags saved".
A failed save shows "Save failed:" followed by the validation error.

To check it worked, open **Tag Explorer** and find `Vehicles/Car1/SpeedKmh` at its mount path.
It is now a real tag that rules can use, and history is available for it without further configuration.

<figure markdown>
![The inspector for the derived tag Total Array Power, listing three dependencies aliased a, b and c, and the expression a.Value + b.Value + c.Value with a green validity tick.](../../images/derived-tag-expression-inspector.png)
<figcaption>Derived tag inspector with live preview, shown for a different example, Total Array Power, that adds three dependencies</figcaption>
</figure>

For the formula rules, refer to [Expression-based derived tags](index.md#expression-based-derived-tags).
When the computation needs more than one expression, refer to [Create a derived tag with a script](Create_a_Derived_Tag_with_a_Script.md).
