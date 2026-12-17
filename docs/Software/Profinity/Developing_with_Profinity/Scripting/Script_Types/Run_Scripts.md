---
title: Run scripts
description: "Run a script on demand, at a fixed interval or on a Quartz cron schedule, and learn how a Run script reports success or failure."
type: reference
owner: Documentation
last_reviewed: 2026-10-20
---

# Run scripts

Run scripts are the general-purpose script type: they run when a user starts them or on a schedule, which suits data collection, testing, and system configuration.
A Run script can use the CAN bus, CAN database (DBC), State, Console, and Tags operations, and can write to the console.
It can also stop early when it checks `Profinity.ScriptCancelled`, as shown in [Cooperative cancellation](./Service_Scripts.md#cooperative-cancellation).

A [Custom Component](../../Custom_Components/index.md) firmware load script, firmware save script, menu button and firmware action also run once.
Refer to [Custom Component scripts](./index.md#custom-component-scripts).

## Settings

A Run script has three modes, chosen with **Script mode**, which defaults to **Run on demand**.

| Script mode | Behaviour |
|-------------|-----------|
| **Run on demand** | Runs the script when a user selects **Run Script** from the script component's menu. **Cancel Script** stops a run that is still going. |
| **Run on time interval** | Runs the script automatically at a fixed interval set with **Time interval** and **Time interval unit**. |
| **Run on CRON schedule** | Runs the script from a [Quartz cron expression](https://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html) entered in **Cron schedule**. |

The scheduled modes use these settings.

| Setting | Type | Default | Description |
|---------|---|---------|-------------|
| **Time interval** | Time | None | The interval between runs in **Run on time interval** mode, for example every 5 minutes or every hour. |
| **Time interval unit** | Choice | Seconds | The unit of the interval: Seconds, Minutes, Hours, or Days. |
| **Cron schedule** | Text | None | A Quartz cron expression for **Run on CRON schedule** mode. |
| **Auto start script** | On or off | Off | When on, a scheduled script starts by itself. Otherwise you start it with **Start Scheduled Script** and stop it with **Stop Scheduled Script**. |

A Quartz expression has six or seven fields that start with seconds, unlike a standard five-field cron expression.
For example, `0 0 6 ? * MON-FRI` runs the script at 06:00 on every weekday.

<figure markdown>
![The script editor for a Python Run Script, showing the Python run template with the RunMe function](../../../images/python_run_script.png)
<figcaption>Run Script Editor</figcaption>
</figure>

## Example

The example shows the basic structure of a Run script in each supported language.
It writes two messages to the console, one fixed and one taken from `Profinity.Message`, and reports success.
The interfaces used by the C# sample are available to a script by default, so the sample needs no `using` line for them.

=== "C#"

    ```csharp
    using System;

    public class CSharpRunExample : ProfinityScript, IProfinityRunnableScript
    {
        public bool Run()
        {
            Profinity.Console.WriteLine("This is a CSharp Message!");
            Profinity.Console.WriteLine(Profinity.Message);
            return true;
        }
    }
    ```

=== "Python"

    ```python
    def RunMe():
        print('This is a Python message!')
        print(Profinity.Message)

    RunMe()
    ```

=== "Lua"

    ```lua
    function RunMe()
        print('This is a Lua message!')
        print(Profinity.Message)
    end

    RunMe()
    ```

## Behaviour

In C# the `Run()` method returns a boolean, where `true` reports success and `false` reports failure.
Python and Lua Run scripts have no return value: the script file runs from the top, so the sample defines a function and then calls it.
A Python or Lua script reports failure by raising an error (or, in Python, by calling `sys.exit()` with a non-zero exit code, where `sys.exit(0)` counts as success).
A failure appears in the script's log, and in the Profinity log at the Error level whether **Log script output** is on or off.

Python scripts run on [IronPython](https://ironpython.net/) with Python 3 syntax, as described on [Supported Languages](../Supported_Languages/index.md).
