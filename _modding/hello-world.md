---
title: Hello World
nav_order: 3
description: Start here for Sovereign Fronts documentation.
parent: Getting Started
---

# Hello World

In this page we will start a new project and simply log to console to get started.

## Logging to console

To get started choose a folder for your mod project and create the following `main.lua` file:
```lua
function link(sf)
end

function ready(sf)
    logger = sf.getLocalLogger()
    logger.log("Hello, World")
end    
```
{: data-title="server/main.lua"}

As you may notice, printing to console here is different from how you'd expect. In lua printing a message is done via the `print()` method! Instead we use [`sf.getLocalLogger()`](https://docs.sovereign-fronts.com/reference/getlocalogger).
- `sf.getLocalLogger()` returns the logger corresponding to the thread/environment the mod is running on
- `sf.getGlobalLogger()` returns the logger associated with the main thread, in other words the server