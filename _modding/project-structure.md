---
title: Project Structure
nav_order: 2
description: Start here for Sovereign Fronts documentation.
parent: Getting Started
---

# Project Structure

In this page you will learn about the correct structure of a mod.

## The core components

A mod is generally composed of 4 main components:
1. The `server` folder which contains scripts that will run on the server-side
2. The `client` folder which contains scripts that will run on the client-side
3. The `assets` folder which contains all of the mod's necessary assets
4. The `meta.yml` file with contains the metadata of your mod (dependencies, id, name, etc.)

It is absolutely necessary to use the folders and files as named. Additionally as a security measure mods can only edit, delete, create or load files in dedicated folders like the `assets` folder. Attempting to do so in any other folder will **not** work and throw an error.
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