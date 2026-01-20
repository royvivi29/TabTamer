# TabTamer 🦁

Regain control over browser tab chaos with awareness and fast cleanup, not strict rules.

TabTamer is a lightweight Chrome extension that helps users manage excessive browser tabs by showing tab counts, setting gentle limits, and enabling one-click cleanup by domain. It is privacy-friendly and works entirely inside the browser.

---

## Table of Contents

- Problem Statement  
- Solution  
- Features  
- Installation  
- Usage  
- Technical Overview  
- Privacy
- Future Roadmap 
- Why This Project Exists  
- License  
- Project Status  

---
## Problem Statement

Browser tab overload is a widespread productivity problem:

- Tabs opened “temporarily” accumulate and are forgotten  
- Important tabs get buried among irrelevant ones  
- Browsers consume excessive memory and slow down  
- Manual tab management causes decision fatigue  
- Existing solutions are either too aggressive or too complex  

**Core problem:**  
Most users do not want strict blocking or heavy automation. They want visibility and control.

---

## Solution

TabTamer follows a **soft-control philosophy**.

Instead of blocking tabs or interrupting browsing, it provides:

- Awareness of how many tabs are open  
- Optional user-defined tab limits  
- Gentle warnings instead of enforcement  
- Tabs grouped by domain  
- One-click cleanup  

The user always stays in control.

---

## Features

### Live Tab Counter
Displays the total number of open tabs across all browser windows.

Example:
You have 42 tabs open

---

### User-Defined Tab Limit
Users can set a personal tab limit (e.g. 10, 20, 30).

- Optional and editable anytime  
- Stored using Chrome sync storage  
- Restored automatically across sessions  

---

### Gentle Warning System
When the tab count exceeds the user’s limit, a warning is shown.

- No blocking  
- No interruptions  
- No forced behavior  

This encourages awareness rather than punishment.

---

### Group Tabs by Domain
All open tabs are grouped by domain name.

Example:
youtube.com (12)
github.com (8)
twitter.com (5)


This makes clutter obvious and manageable.

---

### One-Click Domain Cleanup
Each domain group includes a **Close** button.

Clicking it instantly closes all tabs from that domain.

---

## Usage

1. Click the TabTamer icon  
2. View total open tabs  
3. (Optional) Set a tab limit  
4. Review domains consuming tabs  
5. Close unnecessary tabs with one click  

Tips:
- Check once per day  
- Lower limits for focus work  
- Higher limits for research sessions  

---

## Technical Overview

### Chrome APIs Used

| API | Purpose |
|----|--------|
| `chrome.tabs` | Query and close browser tabs |
| `chrome.storage.sync` | Persist user tab limit |

---

### Architecture Decisions

- Manifest V3  
- No background service workers  
- No frameworks  
- No external dependencies  
- No network requests  

All logic runs inside the popup for simplicity and performance.

---

## Privacy

TabTamer is privacy-first by design.

- No tracking  
- No analytics  
- No external servers  
- No browsing history collection  

Permissions used:
```json
"permissions": ["tabs", "storage"]

```
---
### Future Roadmap
---
Planned improvements(not yet implemented)
- Auto-cleanup rules by domain
- Session restore for closed tab groups

- Local usage insights (no tracking)

- Dark mode

- Keyboard shortcuts

- Tab search and filtering

- Pin/protect important tabs

---
### Why This Project Exists
---
TabTamer was built to solve a real productivity problem while demonstrating:

- Practical use of Chrome Extension APIs

- Clean frontend architecture

- State management with browser storage

- Privacy-first design principles

- Focus on usability over feature overload

The project is intentionally small, understandable, and extensible.

---

### LICENSE
---
MIT License

Copyright (c) 2025 TabTamer

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files to deal in the Software
without restriction.

---
### Project Status
---
Version: 1.0.0

Status: Stable

Manifest: V3

Chrome Web Store: Planned

---