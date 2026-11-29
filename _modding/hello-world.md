---
title: Hello World
nav_order: 4
description: Start here for Sovereign Fronts documentation.
parent: Getting Started
---

# Hello World

In this page we will start a new project and simply log to console to get started.

## Logging to console

To get started choose or make a new project folder and create the following `main.lua` file inside:
```lua
function link(sf)
end

function ready(sf)
    local logger = sf.getLocalLogger()
    logger.log("Hello, World")
end    
```
{: data-title="server/main.lua"}

As you may notice, printing to console here is different from how you'd expect. In lua printing a message is done via the `print()` method! Instead we use [`sf.getLocalLogger()`](https://docs.sovereign-fronts.com/reference/getlocalogger) which returns the logger corresponding to the thread/environment the mod is currently running on, which allows it to be formatted, prefixed and stored in the logs. Printing with `print()` will instead output to the stdout of the server/client without being saved anywhere, which is generally not recommended.