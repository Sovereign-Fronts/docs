---
title: Creating your first Mod
nav_order: 3
description: Creating the Meta File
parent: Getting Started
---

# Creating your first Mod
To create a new mod, as a general rule of thumb the first file you will want to create is the meta file.

The `meta.yml` file is the most important file as it allows Sovereign Fronts to identify, register your mod as well as figure out necessary dependencies for a smooth player experience..
{: .info }

To start off, make a new project folder in your preferred code editor and create the following file:
```yml
# Your mods name, can be anything you want. This is what will be shown to players.
name: My Awesome Mod
# A unique identifier that may not collide with any other mod. Choose something unique!
id: my_cool_mod
# Any name or username, can be left blank for anonimity :D
author: John Doe
# Your mod's current version
version: 0.2.0
# The compatible sf version. This is typically the latest version.
compat: 1.2
# declare dependencies. Use the id's of the given mods:
dependencies:
    - helpermod
    - another_mod
# After which mods to load before and after. To avoid conflicts generally leave this empty unless you are 100% certain it is necessary.
load_after:
load_before:
```
{: data-title="/meta.yml"}