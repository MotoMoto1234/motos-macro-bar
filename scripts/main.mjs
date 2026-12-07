import { applyPreferences, installHotbar, MODULE_ID } from "./hotbar.mjs";

Hooks.once("setup", installHotbar);
Hooks.once("init", () => {
    game.settings.register(MODULE_ID, "enabled", {
        name: "Enable Moto's Macro Bar",
        hint: "Show all five pages on this client. Changes apply immediately.",
        scope: "client", config: true, type: Boolean, default: false,
        onChange: () => ui.hotbar?.render({force: true})
    });
    game.settings.register(MODULE_ID, "layout", {
        name: "Expanded hotbar layout",
        hint: "Keep this arrangement and shrink the bar to fit between the player list and sidebar.",
        scope: "client", config: true, type: String, default: "2:1:2",
        choices: {
            "2:1:2": "2:1:2 — two left, one center, two right",
            "0:5:0": "0:5:0 — five stacked in the center",
            "3:2": "3:2 — three left, two right"
        },
        onChange: applyPreferences
    });
    game.settings.register(MODULE_ID, "reverse-order", {
        name: "Reverse page order",
        scope: "client", config: true, type: Boolean, default: false,
        onChange: applyPreferences
    });
    game.settings.register(MODULE_ID, "visibility", {
        scope: "client", config: false, type: String, default: "", onChange: applyPreferences
    });
    // Clients upgrading from an earlier build may only have the original Boolean preference.
    game.settings.register(MODULE_ID, "auto-hide", {
        scope: "client", config: false, type: Boolean, default: false
    });
});
