---
title: Hello World
nav_order: 2
description: Start here for Sovereign Fronts documentation.
parent: Getting Started
---

# Hello World

In this page we will start a new project and simply log to console to get started.

## Project Structure

A mod is generally composed of 3 directories:
1. The `server` folder which contains scripts that will run on the server-side
2. The `client` folder which contains scripts that will run on the client-side
3. The `assets` folder which contains all of the mod's necessary assets

It is absolutely necessary to use the folders as named. As a security measure mods can only edit, delete, create or load files in dedicated folders like the `assets` folder. Attempting to do so in any other folder will **not** work and throw an error.
{: .important }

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


The entry point of a mod will always be `server/main.lua` and `client/main.lua` with two methods:

- `link()` is the phase reserved for preparing the mods. It allows detecting the environment, expose apis, preload resources, create config files and more.
- `ready()` is the function that runs once the actual game loop launches. This is were tools like rendering and so on become available.