---
title: getLocalLogger()
nav_order: 1
description: getLocalLogger()
parent: API
---

# sf.getLocalLogger()
{: .d-inline-block }

v1.0+
{: .label .label-green }
v2+
{: .label .label-blue }



```lua
function link(sf)
end

function ready(sf)
    local logger = sf.getLocalLogger()
    logger.log("Hello, World")
end    
```