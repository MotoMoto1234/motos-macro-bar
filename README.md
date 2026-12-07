# Moto’s Macro Bar

[![Moto’s Macro Bar 2.0.1](https://img.shields.io/badge/Macro%20Bar-2.0.1-435D8C?style=for-the-badge)](https://github.com/MotoMoto1234/motos-macro-bar/releases)
[![Foundry VTT 14.371](https://img.shields.io/badge/Foundry%20VTT-14.371-287D3C?style=for-the-badge&logo=foundryvirtualtabletop&logoColor=white)](#compatibility)
[![Carolingian UI 4.6.9 optional](https://img.shields.io/badge/Carolingian%20UI-4.6.9%20%28Optional%29-684785?style=for-the-badge)](#compatibility)

[![Buy me a coffee on Ko-fi](https://img.shields.io/badge/Buy%20me%20a%20coffee-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/motomoto0295)

> [!IMPORTANT]
> **My release-testing pledge**  
> I test every build in my live Foundry games before releasing it. Hotfixes are the only exception. This pledge applies to all of my Foundry modules.

Moto’s Macro Bar shows all five Foundry VTT macro pages at once. Pick a layout and the bar shrinks to fit between the player list and sidebar as available space changes.

## Compatibility

- **Foundry VTT 14.371** is the supported baseline. The module works independently of the game system.
- **Carolingian UI 4.6.9** is optional. The expanded bar uses its own visibility controls. Turning it off restores Carolingian’s controls and saved collapse preference.
- Disable **Monk’s Hotbar Expansion** and **Responsive Monk’s Hotbar** before using Moto’s Macro Bar.

## Install

1. Extract the V14 ZIP into the V14 user data directory's `Data/modules` folder. Confirm that `motos-macro-bar/module.json` is directly inside it and restart Foundry if needed.
2. Enable **Moto’s Macro Bar** in **Manage Modules**.
3. In **Settings → Configure Settings → Moto’s Macro Bar**, turn on **Enable Moto’s Macro Bar**. Each client opts in individually.

The module uses Foundry's existing 50 hotbar assignments. Upgrades retain the module ID and the client setting keys. Use a separate V14 user data directory when upgrading a V13 world.

For published releases, Foundry Setup also accepts the [release manifest](https://github.com/MotoMoto1234/motos-macro-bar/releases/latest/download/module.json).

## Layouts

| Layout | Macro rows | Controls |
| --- | --- | --- |
| **2:1:2** (default) | Two left, one center, two right | Horizontal, above the center row |
| **0:5:0** | All five rows stacked in the center | Horizontal, above the stack |
| **3:2** | Three left, two right | Vertical, beside the right column |

Pages fill bottom to top within each column, starting on the left. In **2:1:2**, page 1 occupies the solo center row. **Reverse page order** reverses the surrounding pages and keeps page 1 centered. Page 1’s slot numbers are light blue in every layout. The number keys run macros from the selected Foundry hotbar page.

The bar reserves space for a visible chat notification log in **Chat Cards** mode. **Notification Pip** makes that space available to the bar.

## Controls

The rounded control group puts **Menu**, **Show/Hide**, and **Lock** in that order.

- **Left-click the middle button** to toggle Show and Hide. Hide slides the macro rows below the screen and leaves the controls visible. Left-clicking during Auto-hide switches to Hide.
- **Right-click the middle button** to toggle Auto-hide. Hover along the screen’s bottom edge beneath the bar to reveal it. The bar stays open while your pointer is over the layout, including the gaps between slots. Turning Auto-hide off restores the previous Show or Hide mode.
- **Lock** uses Foundry’s native hotbar lock. Right-click any assigned macro to access its native context menu.

The expanded layout hides the native mute, page arrows, and clear-all controls. Use a slot's context menu to remove an individual assignment.

The visibility mode is saved per client. Turn off **Enable Moto’s Macro Bar** to return to Foundry’s default hotbar with your current macro assignments.

## Credits and license

Distributed under the GNU General Public License v3. The slot styling is adapted from Monk’s Hotbar Expansion by IronMonk (IronMonk108). [License](LICENSE) · [Attribution and notices](NOTICE.txt)
