---
title: Redirect component
description: "Immediately navigates to another page or address when the dashboard displays the component."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Redirect component

A redirect navigates to another location as soon as the dashboard displays the component.
The component draws nothing, so it belongs in a dashboard that exists only to send the user elsewhere.

Use a redirect in a dashboard that forwards the user to another page or to an external address.
A redirect cannot wait for the user to select it, so for a link use an [Action](../Interactive/Actions.md) with `invoke: Navigate`, or an `a` element in an [HTML](HTML.md) component.

## Parameters

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `url` | string | Yes | None | Location to navigate to. A path that starts with a single `/` opens inside the web interface. Any other address replaces the current page in the same browser tab |

Profinity accepts `id` and `class` but ignores them.

## Example

Enter the example in the **YAML** tab of the dashboard editor, as described in [Build a dashboard](../../Build_a_Dashboard.md).

``` yaml
dashboard:
  items:
    - row:
        items:
          - redirect:
              url: /component?componentId=Battery%20Pack
```
