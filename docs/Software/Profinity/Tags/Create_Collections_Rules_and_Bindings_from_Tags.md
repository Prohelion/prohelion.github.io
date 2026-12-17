---
title: Create collections, rules, and dashboard bindings from tags
description: Right-click tags in Tag Explorer to create collections, rules, and dashboard bindings from the selection, without copying it into the editors by hand.
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# Create collections, rules, and dashboard bindings from tags

The **Tag Explorer** context menu creates [collections](Collections/index.md), [rules](Rules/index.md), and [dashboard](../Customising_Profinity/Dashboards/index.md) bindings from selected tags.
It saves copying the selection into the visual editors by hand.
**Tag Explorer** itself requires the **View tags** permission.
The context menu always offers **Copy value(s)**, and each action after it checks its own permission.

The menu shows an action disabled when the user lacks its permission.
The actions after **Copy value(s)** appear only for a user who holds at least one of their permissions.
[Menu actions](#menu-actions) lists the permission for each action.

To create one from selected tags:

1. Open **TAG EXPLORER** from the side menu.
2. Right-click a leaf tag or a branch to open the context menu. You can select any number of leaf tags and branches together. The table under [Menu actions](#menu-actions) shows which actions each kind of selection allows.
3. Choose an action from the menu.
4. Complete the configuration in the visual editor and save it. The new collection, rule, or binding then appears in that editor.

<figure markdown>
![Tag Explorer context menu open on a leaf tag, listing the actions for creating collections and rules and adding the tag to a dashboard](../images/tag-explorer-context-menu.png)
<figcaption>Tag Explorer context menu</figcaption>
</figure>

## Menu actions

| Action | Scope | Permission |
|--------|-------|------------|
| **Copy value(s)** | Any selection | **View tags** |
| **Add tag(s) to dashboard…** | Leaf tags only, when a dashboard exists to add to | **Modify dashboards** |
| **Create collection from tag(s)…** | Branch, leaf, or root | **Modify tag collections** |
| **Create rule from tag(s)…** | Selected tags | **Modify tag rules** |
| **Rules on this tag** | Selected tags | **View tag rules** |

The actions behave as follows:

- **Add tag(s) to dashboard…** needs a dashboard to add to, either a saved dashboard of a component you can view or a custom home dashboard that the profile uses. It opens the **Add tags to dashboard** picker and creates a binding draft. Completing the bind still requires the dashboard editor.
- **Create collection from tag(s)…** opens a submenu for the primary filter (**Branch**, **Meta type**, **Unit**, **Value**, or **Quality**). It then opens an insert-location picker, and then the collections visual editor with a draft collection.
- **Create rule from tag(s)…** opens an insert-location picker, and then the rules visual editor with a draft rule.
- **Rules on this tag** lists the rules that run on the selection and opens the rules editor with the chosen rule selected.

**Rules on this tag** shows each rule as the rule source, a colon, and the rule name.
It is greyed out when no rule runs on the selection, so use it in **Tag Explorer** to check whether a rule is attached to a tag.
The create actions open the editor with a draft, and the collection, rule, or binding exists only once you save it in the editor.

You can also start rules from two other places.
Right-click a dashboard element that is bound to tags to choose **Create rule from this element…**.
Right-click a collection in the collections editor to choose **Create rule from collection…**.

## Expressions the menu generates

The create-collection and create-rule flows generate the expressions automatically.
A selection of leaf tags becomes a set of `tag.Is("…")` matches.
A single selected branch becomes a scope prefix with the expression `tag.HasValue`.
Two or more selected branches become `tag.MatchesPath("…")` matches joined with `||` and combined with `tag.HasValue`.

For collections, a primary filter other than **Branch** replaces this with an expression built from the selected tags' metadata type, unit, value, or quality.
Refer to [Tag expressions](Selecting_Tags/Tag_Expressions.md) for the syntax.

For the next step, refer to [Tag collections](Collections/index.md), [Tag rules](Rules/index.md), or [Rule actions](Rules/Actions/index.md).
For dashboard bindings, refer to the [Visual Editor](../Customising_Profinity/Dashboards/Build_a_Dashboard.md), and for the tag layer as a whole, refer to [Tag layer](index.md).
