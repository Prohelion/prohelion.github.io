---
title: Build an expression with the guided builder
description: Use the guided builder in the collections and rules editors to assemble a tag expression from a form, preview the matching tags, and check that it is valid.
type: task
owner: Documentation
last_reviewed: 2026-10-15
---

# Build an expression with the guided builder

The guided builder assembles a [tag expression](Tag_Expressions.md) from a form, so you do not need to type the syntax.
This procedure builds a condition in the expression panel of a collection or a rule, with the collection or rule open in its visual editor.
Derived tag formulas are written as free text, because the builder cannot express them.
Building an expression needs the **View tag rules** permission, because the builder validates and previews the expression with it. Saving the rule needs the **Modify tag rules** permission, and saving a collection needs the **Modify tag collections** permission.

1. Expand the expression panel, which is titled **Expression** by default.
2. In the first condition row, select a facet, such as **Has value** or **Numeric value**, from the first drop-down. The row shows the fields for that facet. Refer to [Tag expressions](Tag_Expressions.md#guided-builder-facets) for what each facet writes.
3. Enter the values for the facet, such as an operator and a number for **Numeric value**.
4. To add a condition, select **Add**. The new row is joined to the previous row with **AND**.
5. Optional: To join a row with **OR**, change the **AND** drop-down above that row to **OR**.
6. Optional: To remove a condition, select the trash icon at the end of its row.
7. Optional: Select **Preview** to list the tags that match. The button changes to **Hide**, which closes the list.

The expression text box shows the expression that the rows produce, with a check mark beside it when the expression is valid.
A warning icon means the expression is not valid, and pointing at it shows the reason.

<figure markdown>
![The Expression panel of the collections editor with a Has value row and a Numeric value row joined by AND, the ADD and HIDE buttons, the expression text with a green check mark, and the preview list of matching tags.](../../images/guided-builder-expression.png)
<figcaption>Guided builder with two conditions and the preview open</figcaption>
</figure>

Save the collection or rule in the editor to keep the expression.

## When the builder cannot show an expression

| What you see | Cause | What to do |
|---|---|---|
| The panel shows "This expression cannot be shown in the guided builder, so it can only be edited as text", and **Add** is unavailable. | The expression uses syntax that the builder cannot represent. The same applies when the condition needs a last-segment name match (`tag.MatchesName`), an exact full path (`tag.Is`), a numeric metadata field (`tag.Meta.Number`), or a complex `&&` / `||` combination. | Edit the expression text box directly. |

For the members you can type, refer to [Tag expressions](Tag_Expressions.md).
To put the expression to use, refer to [Create a collection](../Collections/Create_a_Collection.md) or [Create a rule](../Rules/Create_a_Rule.md).
