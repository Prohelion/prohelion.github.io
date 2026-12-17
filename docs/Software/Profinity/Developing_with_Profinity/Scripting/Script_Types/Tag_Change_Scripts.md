---
title: Tag change scripts
description: "Run a script each time a watched tag changes, choose the tags to watch, and publish computed tags without polling."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Tag change scripts

A Tag Change script runs each time the value of a watched tag changes.
It suits reacting to another component's output, computing values that need more than a single expression, and chaining automation, without polling the tag on a timer.

A script becomes a Tag Change script by setting its **Script mode** to **Run on tag change**.
It implements the `OnTagChange` method (C#) or the `on_tag_change` function (Python and Lua), which receives the tag's id and a sample holding the new value, quality, and timestamp.
The script can read and write other tags with [Tags](../Script_Operations/Tags.md) and keep earlier values between calls with [State](../Script_Operations/State.md).

## Settings {#choosing-what-to-watch}

Enable scripting in [Application config](../../../Administration/System_Configuration/Application_Config.md) first, as every script type requires it.
A Tag Change script is a **CSharp Script**, **Python Script**, or **Lua Script** component with **Script mode** set to **Run on tag change**.
Set its tags to watch in the **Tag change settings** category.

| Setting | Type | Default | Description |
|---------|------|---------|-------------|
| **Tag paths** | List of full tag paths | Empty | Explicit full tag paths to watch. |
| **Collections** | List of tag collections | Empty | Tag [Collections](../../../Tags/Collections/index.md) to watch. Profinity resolves members from the profile collections file, `collections.yaml`. Refer to [Collections](../../../Tags/Collections/index.md). |

The script watches the union of the two lists, and it needs at least one tag path or collection.

## The method and its arguments

Profinity calls the method once for each tag that changes, passing:

| Argument | Description |
|----------|-------------|
| `tagId` | The id of the tag that changed. |
| `sample` | The new reading: `Value`, `Quality` (`Good`, `Unavailable`, `Stale` or `Bad`), `UtcTimestamp`, `Reason` and `Message`. |

=== "C#"

    ```csharp
    using System;
    using Profinity.Sdk.Abstractions.Scripting;
    using Profinity.Sdk.Models.Tags;

    public class CSharpTagChangeExample : ProfinityScript, IProfinityTagChangeScript
    {
        public void OnTagChange(string tagId, DataTagSample sample)
        {
            object previous = Profinity.State.Get(tagId);
            Profinity.Console.WriteLine("CSharp Tag Change : " + tagId + " = " + sample.Value + " (was " + previous + ")");
            Profinity.State.Set(tagId, sample.Value);
        }
    }
    ```

=== "Python"

    ```python
    def on_tag_change(tagId, sample):
        previous = Profinity.State.Get(tagId)
        print("Python Tag Change : " + str(tagId) + " = " + str(sample.Value) + " (was " + str(previous) + ")")
        Profinity.State.Set(tagId, sample.Value)
    ```

=== "Lua"

    ```lua
    function on_tag_change(tagId, sample)
        local previous = Profinity.State:Get(tagId)
        print('Lua Tag Change : ' .. tostring(tagId) .. ' = ' .. tostring(sample.Value) .. ' (was ' .. tostring(previous) .. ')')
        Profinity.State:Set(tagId, sample.Value)
    end
    ```

With **Log script output** on, each call writes a line to the Profinity log at the Info level. The line starts with `CSharp Tag Change :`, `Python Tag Change :` or `Lua Tag Change :`, followed by the tag ID, the new value and the previous value. Refer to [Console](../Script_Operations/Console.md).

Profinity offers the matching template when you create a script of that type. To use an example, open the script in the **Edit Script** window and paste the example in place of the template.

!!! warning "One call per tag"
    The `sample` argument is only the tag that changed.
    Reading any other tag returns its live value at that moment, not the value published together with this change.
    A frame, a payload, or a group of tags written as one update are already separate changes before the method runs.
    Sibling tags are therefore not guaranteed to be consistent with each other.

To read the tag that fired, including its quality and timestamp, pass its tag ID back to [`Profinity.Tags`](../Script_Operations/Tags.md) with a leading `/`, which is the root of the tag tree.

In C# and Python, write `Profinity.Tags.GetSample("/" + tagId)`.
In Lua, write `Profinity.Tags:GetSample('/' .. tagId)`.
Without the `/`, Profinity treats the id as relative to the script's host component.

## Publishing a computed tag

A common use is computing one tag from another, such as converting `SpeedMph` into `SpeedKmh` each time the source tag changes, and publishing the result with [`Profinity.Tags.SetValue`](../Script_Operations/Tags.md#writing-tag-values).
[Create a derived tag with a script](../../../Tags/Derived_Tags/Create_a_Derived_Tag_with_a_Script.md) gives the steps and that example in C#, Python, and Lua.
Profinity also adds the derived tag example scripts `CSharpDerivedTagTemplate.cs`, `PythonDerivedTagTemplate.py`, and `LuaDerivedTagTemplate.lua` to `example_scripts/` in the [Artefacts directory](../../../Installation/Artifacts_Directory.md) on its first start.
Refer to [Derived tags](../../../Tags/Derived_Tags/index.md) for when to choose this over an expression-based derived tag.

## Behaviour

!!! warning "Running the script by hand does not call this method"
    Run on demand and scheduled runs do not call `OnTagChange` or `on_tag_change`.
    Only a change to a watched tag does, so test by changing the tag.

The method runs when a watched tag's value changes.
Only a change in value calls it. Writing the same value again, or a change of quality alone such as a tag going stale while it keeps its last value, leaves the method idle.

### Trigger overlap

If the method is still running when another change arrives, **Trigger overlap** decides what happens, as described under [Script settings](./index.md#script-settings).

Keep the method fast.
A slow script under **Queue** builds a backlog, and under **Drop** silently misses changes.
Store previous values in [State](../Script_Operations/State.md) rather than recomputing them.

To limit how long each run takes, set **Maximum run time (seconds)**. The limit sets `Profinity.ScriptCancelled` to true, and the handler stops early only when the script checks that flag.

For the other script modes, refer to [Script types](./index.md), and for a worked first script, refer to [How to write your first script](../../../How_To_Guides/Write_Your_First_Script.md).
