---
title: Receive scripts
description: "Run a script each time a matching CAN packet arrives, choose which packets reach it, and keep the handler fast."
type: reference
owner: Documentation
last_reviewed: 2026-10-14
---

# Receive scripts

Receive scripts handle incoming CAN (Controller Area Network) messages in real time.
A script in Run on receipt of CAN message mode runs automatically when a matching CAN packet arrives, and gets the packet as an argument.
This suits CAN bus monitoring, protocol implementation, and any case that needs an immediate response to a CAN message.
The script implements a `Receive` method (C#) or a `receive` function (Python and Lua).

## Settings

Three settings decide which packets reach the script.

| Setting | Type | Default | Meaning |
|---------|---|---------|---------|
| **Base address** | Hexadecimal number | `0x0` | The base CAN address of the device, entered in hexadecimal. |
| **Address range** | Hexadecimal number | `0x0` | The number of addresses above Base address that the script receives, entered in hexadecimal. The script receives a packet when its CAN ID is from Base address to Base address plus Address range, inclusive, so 0 receives only the Base address. |
| **Milliseconds valid** | Time | 5000 | How long traffic from the device counts as valid before Profinity assumes the connection is lost. The range is -1 to 60000, and -1 means traffic never expires. |

<figure markdown>
![The script editor for a Python Run On Receipt script, showing the Python receive template with its comments and the receive function](../../../images/python_run_on_receipt_script.png)
<figcaption>Receive Script Editor</figcaption>
</figure>

## Example

The example is the minimum implementation of a Receive script in each supported language.
It implements the `Receive` handler, reads the CAN ID of the incoming packet in hexadecimal format with `CanIdAsHex`, and writes it to the Profinity console.

=== "C#"

    ```csharp
    using System;
    using Profinity.Sdk.Models.CANBus;

    public class CSharpReceiveExample : ProfinityScript, IProfinityReceiverScript
    {
        public void Receive(CanBusPacket canPacket)
        {
            Profinity.Console.WriteLine("CSharp CanBusId Received : " + canPacket.CanIdAsHex);
        }
    }
    ```

=== "Python"

    ```python
    def receive(canPacket):
        print("Python CanPacket Id Received : " + canPacket.CanIdAsHex)
    ```

=== "Lua"

    ```lua
    function receive(canPacket)
        print('Lua CanPacket Id Received : ' .. canPacket.CanIdAsHex)
    end
    ```

## Behaviour

A Receive script runs for each matching CAN packet.
On a busy bus that can mean many invocations per second.
If a run is still going when the next packet arrives, **Trigger overlap** decides what happens.
**Drop**, the default, discards the packet.
**Queue** keeps up to **Queue depth** packets (from 1 to 100, default 8) and runs them in order after the current run.
Keep the `Receive` or `receive` handler short, because a slow handler delays other work.
Avoid blocking calls such as `time.sleep` in Python and `Thread.Sleep` in C#, and avoid long calculations, locks, and slow input or output.

The **Trigger overlap** setting decides what happens to a packet that arrives while the handler is still running, as described under [Script settings](./index.md#script-settings).
The Python and C# receive templates note that **Queue** keeps a short backlog.

Heavier processing belongs in a [Service scripts](./Service_Scripts.md), with the handler passing a small amount of data to a queue.

## Troubleshooting

| What you see | Cause | What to do |
|---|---|---|
| The script runs for some packets and misses others while it is busy | **Trigger overlap** is **Drop**, the default, which discards a packet that arrives during a run | Set **Trigger overlap** to **Queue**, set **Queue depth** (1 to 100, default 8) to suit the traffic, and shorten the `Receive` or `receive` handler. |
| No packets reach the script | **Base address** and **Address range** do not cover the CAN IDs that the device sends | Set **Base address** to the device's base CAN address and **Address range** to cover its addresses, both in hexadecimal. |

