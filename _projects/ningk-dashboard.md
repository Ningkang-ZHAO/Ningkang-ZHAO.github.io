---
layout: page
title: Ningk Dashboard
description: Bringing project navigation and daily planning into Visual Studio Code.
img: assets/img/projects/ningk-dashboard-webview-0.2.1.png
importance: 1
category: Life
github: https://github.com/Ningkang-ZHAO/Ningk-Dashboard
---

_Developer tools · Workflow design_

Open the editor. Find your project. See the day ahead. I built Ningk Dashboard to bring these everyday actions together in a single VS Code tab.

[Explore the source ↗](https://github.com/Ningkang-ZHAO/Ningk-Dashboard)

[Read the documentation ↗](https://github.com/Ningkang-ZHAO/Ningk-Dashboard#readme)

- **Work:** Interface design & extension development
- **Built with:** JavaScript · VS Code API · HTML/CSS
- **Distribution:** VS Code extension · MIT license

{% include figure.liquid path="assets/img/projects/ningk-dashboard-webview-0.2.1.png" alt="Ningk Dashboard webview rendered from version 0.2.1 source, showing its compact language button and official mainland China calendar for January 2027" class="img-fluid rounded z-depth-1" zoomable=true %}

## A useful starting point inside the editor

A development environment is also a place to return to work: choose a project, check a date, and decide what to do next. Ningk Dashboard gives those actions a shared home inside VS Code, with a project launcher alongside a clock, weather, calendar, and to-do list.

I designed the interface around a persistent project sidebar and a card-based overview. The dashboard uses VS Code theme variables, so its surfaces and controls follow the active editor theme. Project entries are managed through the interface; adding a folder or repairing a path does not require hand-editing JSON.

## From a start page to a working tool

### Projects within reach

Open a project folder from the sidebar. Add entries through the “+” control or command palette, change a path with the folder picker, and remove an entry after confirmation. An Edit control complements the context menu.

### A calendar with multiple sources

Combine location-based holiday information, custom entries, and network iCalendar subscriptions in a monthly view. Select a date to inspect its entries; events with a URL can open their associated page.

### Tasks that stay available

Add, complete, and delete tasks in the dashboard. To-do items persist in VS Code extension global state, while project entries remain in VS Code settings.

### Weather with a choice of location

Open-Meteo supplies current conditions. Approximate IP location, manually configured coordinates, and an off setting accommodate different preferences, including cases where a VPN affects location detection.

## A dashboard in your language

A compact globe-and-current-language button sits at the end of the toolbar. It opens VS Code's native searchable language picker, with the current language marked and each option written in its own language. The dashboard supports English, Simplified and Traditional Chinese, Japanese, Korean, German, French, Spanish, Brazilian Portuguese, and Russian. The choice is saved independently of the VS Code display language and applies to controls, dialogs, notifications, weather descriptions, and date formatting.

Changing the language preserves the selected calendar date, displayed month, and unfinished task draft. User-written project names, tasks, and subscribed calendar content keep their original text.

In v0.2.1, I replaced the prominent language form field with a smaller, transparent control so refresh and calendar actions remain easier to scan. The control retains a visible language name, an accessible label, hover feedback, a keyboard focus indicator, and native picker behavior. Canceling or selecting the current language leaves the view intact.

## The engineering behind the interface

The extension host handles configuration, persistence, and network requests; the webview renders the dashboard and sends user actions back through messages. This connects familiar web interface techniques with native VS Code commands, folder pickers, and settings.

Calendar integration includes parsing iCalendar event fields, unfolding continued lines, handling fixed-date yearly recurrences, and deduplicating entries. Holiday regions come from cached IP geolocation, independently of interface language, with a manual override available. Country-specific adapters download official publications: government-published holiday and make-up workday notices for mainland China, Cabinet Office CSV data for Japan, government iCalendar feeds for Hong Kong and U.S. federal employees, and GOV.UK bank-holiday data for the selected UK division.

Holiday data is cached by country, division, and year, and a failed update retains the last successful data. The calendar displays the source, scope, time zone, update time, and cache status. Official local names are preserved. All-day holidays remain local calendar dates; timed subscription events respect UTC or their declared time zone. A government holiday calendar is presented with its own applicability, rather than treated as an individual employer's schedule.

Coverage is explicit: the mainland China adapter currently has verified notice links for 2026 and 2027, and other connected feeds cover the years their publishers supply. Unconnected regions and unpublished years are shown as unavailable. Custom subscriptions provide another way to connect an official calendar without substituting a global dataset.

I also addressed behavior outside the visible interface. Panel restoration and a session-based auto-open guard handle editor restarts and extension-host reloads, so the dashboard can be restored without repeatedly interrupting an editing session.

## Refining the everyday details

1. **Restore the existing dashboard.** The v0.1.3 changes narrowed activation and added webview restoration to address duplicate dashboards after restarts or extension-host reloads.

2. **Open once per window session.** The v0.1.4 change prevents remote or Jupyter extension-host reloads from repeatedly bringing the dashboard over the active editor.

3. **Make project management reachable.** The v0.1.5–0.1.8 changes added path editing and removal, refined the context menu, and provided an explicit Edit button for users without right-click access.

4. **Keep occasional settings in proportion.** The v0.2.1 language control uses a quiet toolbar button and a native searchable picker, reducing visual competition while preserving discoverability and keyboard access.

These iterations show the part of tool building I want to carry into larger projects: connecting the interface to real workflows, then treating persistence, recovery, and small interaction details as part of the product.

**Try it in your own workspace.** The repository includes the extension source, command reference, and configuration examples for calendars and weather.

[View Ningk Dashboard on GitHub ↗](https://github.com/Ningkang-ZHAO/Ningk-Dashboard)
