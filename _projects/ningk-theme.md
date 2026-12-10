---
layout: page
title: Ningk Theme
description: A graphite dark theme and a warm, paper-like light theme for Visual Studio Code.
img: assets/img/projects/ningk-theme-cover.svg
importance: 2
category: Life
github: https://github.com/Ningkang-ZHAO/Ningk-Theme
---

**Two palettes for coding and writing: Ningk and Ningk Light.**

I created Ningk Theme to give my VS Code workspace a consistent look across code, Markdown, and the surrounding interface. The extension pairs a graphite dark theme with a warm light theme. Each has its own surface and foreground colors, while syntax roles share a recognizable color family.

[View on GitHub](https://github.com/Ningkang-ZHAO/Ningk-Theme) · [Compare the palettes](#palette)

{% include figure.liquid path="assets/img/projects/ningk-theme-cover.svg" alt="Ningk and Ningk Light side by side, composed from the project's actual VS Code screenshots" class="img-fluid rounded z-depth-1" %}

## Ningk: graphite and blue

The dark variant uses a graphite editor, a slightly lighter sidebar, and soft gray text. Blue accents mark links and focus states. Coral keywords, peach types, and teal read-only variables bring structure to the code without making every element equally prominent.

The darker palette is designed for writing and coding in a subdued workspace.

{% include figure.liquid path="assets/img/projects/ningk-theme-dark.png" alt="Actual VS Code screenshot of Ningk, showing the project README with graphite surfaces and Markdown highlighting" class="img-fluid rounded z-depth-1" zoomable=true %}

## Ningk Light: a paper-like workspace

Ningk Light moves the same visual language onto warm off-white surfaces. The editor is paired with a beige-gray sidebar and dark gray text. Syntax colors are adjusted for the light background: deeper blue functions, terracotta types, coral keywords, and muted teal constants.

I designed this palette for reading, notes, and daylight work. It offers a different overall brightness while keeping the roles of navigation, prose, and syntax familiar.

{% include figure.liquid path="assets/img/projects/ningk-theme-light.png" alt="Actual VS Code screenshot of Ningk Light, showing the same README with warm light surfaces and adjusted Markdown colors" class="img-fluid rounded z-depth-1" zoomable=true %}

## Palette

These values come directly from the two theme definitions. The surface colors establish the workspace; the syntax colors identify the role of the text.

| Role                                 | Ningk     | Ningk Light |
| ------------------------------------ | --------- | ----------- |
| Editor background                    | `#181A1F` | `#F7F4EE`   |
| Sidebar background                   | `#1D2026` | `#EFEAE1`   |
| Editor foreground                    | `#D7DAE0` | `#383A42`   |
| Comments                             | `#5C6370` | `#A0A1A7`   |
| Strings                              | `#89A6B8` | `#58798B`   |
| Keywords and parameters              | `#E56B6F` | `#C85E63`   |
| Functions and methods                | `#4F7CAC` | `#4F6F9A`   |
| Types and classes                    | `#E2A07E` | `#B66B50`   |
| Read-only variables and enum members | `#4FA3A5` | `#3F7F80`   |

Functions, types, parameters, and read-only variables have semantic token colors when the language tooling supplies that information. TextMate rules cover the underlying syntax highlighting, including comments, strings, and keywords.

## Made for Markdown, too

Writing is part of the workflow this theme was built for. Both variants include dedicated colors for heading levels, links, quotations, lists, emphasis, inline code, and fenced code blocks. Comments and quotations use italic styling; headings and strong emphasis have their own weight and color.

The design extends into the workbench: activity bars, sidebars, panels, tabs, lists, inputs, buttons, notifications, and status bars all have palette-specific colors. The editor and its controls belong to the same visual system.

## Choose your theme

With the extension installed, open **Preferences: Color Theme** from the VS Code Command Palette and choose:

- **Ningk** for the dark palette.
- **Ningk Light** for the light palette.

Both are included in the **Ningk-Theme** extension. The project is MIT-licensed, with the full palette definitions and source available on [GitHub](https://github.com/Ningkang-ZHAO/Ningk-Theme).
