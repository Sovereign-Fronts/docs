---
title: getLocalLogger()
nav_order: 1
description: getLocalLogger()
parent: API
---

# getLocalLogger()
{: .d-inline-block }

v1.0+
{: .label .label-green }
link, ready
{: .label .label-blue }
client, server
{: .label .label-yellow }

A server launches each game on a separate thread, each receiving its own separate logger. `getLocalLogger()` returns the logger corresponding to the current thread/environment the mod is running on.

### Example Usage

```lua
function link(sf)
    local logger = sf.getLocalLogger()
    logger.log("Initializing mod...")
    logger.warn("Could not verify if a newer version is available")
end
```

```lua
function ready(sf)
    local logger = sf.getLocalLogger()
    logger.log("Hello, World")
end    
```