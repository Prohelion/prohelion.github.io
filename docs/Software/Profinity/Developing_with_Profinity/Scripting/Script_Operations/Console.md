---
title: Console
description: "Write standard and error output from a Profinity script, and find out when that output reaches the Profinity log."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Console

Console output is available in every script and writes to two streams.
Standard output reaches the Profinity log at the `Info` level only when the script's **Log script output** setting is on.
The setting is off by default. It sits in the **Script settings** group on the script component's **Settings** tab.

If the `print()` output of a script does not appear in the log, switch the setting on.
Error output and script exceptions always reach the Profinity log at the `Error` level, whatever the setting.

Each language writes to the console in its own way.
In C# the console is `Profinity.Console`.
In Python, `print()` writes standard output and `print(..., file=sys.stderr)` writes error output.
In Lua, `print(...)` writes standard output and the `stderr(...)` global writes error output.
Python and Lua scripts can also call `Profinity.Console.WriteLine` in Python and `Profinity.Console:WriteLine` in Lua, which the scripts that `profinity-script new` creates use.

## Example usage

The examples in this section show standard output and error stream usage in each language.

=== "C#"

    ```csharp
    // Write normal program output
    Profinity.Console.WriteLine("Starting script execution...");

    try
    {
        // Perform some operation
        Profinity.Console.WriteLine("Operation completed successfully");
    }
    catch (Exception ex)
    {
        // Write error to error stream
        Profinity.Console.Error.WriteLine($"Error occurred: {ex.Message}");
    }
    ```

=== "Python"

    ```python
    import sys

    # Write normal program output
    print("Starting script execution...")

    try:
        # Perform some operation
        print("Operation completed successfully")
    except Exception as ex:
        # Write error to error stream
        print(f"Error occurred: {ex}", file=sys.stderr)
    ```

=== "Lua"

    ```lua
    -- Write normal program output
    print('Starting script execution...')

    local ok, err = pcall(function()
        -- Perform some operation
        print('Operation completed successfully')
    end)

    if not ok then
        -- Write error to error stream
        stderr('Error occurred: ' .. tostring(err))
    end
    ```

The standard output stream is for normal program output and the error stream is for error messages and warnings.
Profinity holds output in memory, so limit how much a script writes.