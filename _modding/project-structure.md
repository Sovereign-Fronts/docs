---
title: Project Structure
nav_order: 2
description: Start here for Sovereign Fronts documentation.
parent: Getting Started
---

# Project Structure

In this page you will learn about the structure of a mod. It is composed of four main components:
1. The `server` folder contains the scripts that will run on the server-side
2. The `client` folder contains the scripts that will run on the client-side
3. The `assets` folder contains all of the mod's necessary assets
4. The `meta.yml` file contains the metadata of your mod (dependencies, id, name, etc.)

It is absolutely crucial that you use the folders and files as named, otherwise Sovereign Fronts won't recognize them.
{: .important }

## Project entry points

The entry point of a mod will always be `server/main.lua` and `client/main.lua` with two methods:

- `link(sf)` is the phase reserved for preparing the mods. It allows detecting the environment, expose apis, preload resources, create config files and more.
- `ready(sf)` is the function that runs once the actual game loop launches. This is were tools like rendering and so on become available.

```lua
function link(sf)
end

function ready(sf)
end    
```
{: data-title="server/main.lua"}