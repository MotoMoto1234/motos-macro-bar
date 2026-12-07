import { fitHotbar, stopFitting } from "./fit.mjs";

export const MODULE_ID = "motos-macro-bar";

const modes = {
    show: {icon: "fa-eye", label: "Show", rightClick: "auto-hide"},
    hide: {icon: "fa-eye-slash", label: "Hide", rightClick: "auto-hide-from-hide"},
    "auto-hide": {icon: "fa-angle-up", label: "Auto-hide", rightClick: "show"},
    "auto-hide-from-hide": {icon: "fa-angle-up", label: "Auto-hide", rightClick: "hide"}
};

function visibility() {
    let saved = game.settings.get(MODULE_ID, "visibility");
    if (Object.hasOwn(modes, saved)) return saved;
    return game.settings.get(MODULE_ID, "auto-hide") ? "auto-hide" : "show";
}

export function applyPreferences() {
    let bar = ui.hotbar?.element;
    if (!bar?.classList.contains("mmb-expanded")) return;
    bar.dataset.mmbLayout = game.settings.get(MODULE_ID, "layout");
    bar.toggleAttribute("data-mmb-reversed", game.settings.get(MODULE_ID, "reverse-order"));
    let mode = visibility();
    let auto = mode.startsWith("auto-hide");
    bar.dataset.mmbVisibility = auto ? "auto-hide" : mode;
    let button = bar.querySelector("[data-action=motoToggleVisibility]");
    let {icon, label} = modes[mode];
    button.className = `ui-control icon fa-solid ${icon}`;
    let hint = `Macro bar is set to ${label}. Left-click to ${mode === "hide" ? "show" : "hide"}. Right-click to turn Auto-hide ${auto ? "off" : "on"}.`;
    button.dataset.tooltipText = hint;
    button.setAttribute("aria-label", hint);
    fitHotbar(bar);
}

function toggleVisibility(event) {
    let mode = visibility();
    if (event.button === 2) {
        event.preventDefault();
        return game.settings.set(MODULE_ID, "visibility", modes[mode].rightClick);
    }
    return game.settings.set(MODULE_ID, "visibility", mode === "hide" ? "show" : "hide");
}

function expandBar(bar, activePage) {
    let nativeMenu = bar.querySelector("#action-bar");
    let slots = Array.from(nativeMenu.children);
    let fragment = document.createDocumentFragment();
    for (let page = 1; page <= 5; page++) {
        let menu = document.createElement("menu");
        menu.className = "action-bar hotbar-page-row flexrow";
        menu.dataset.page = String(page);
        menu.dataset.tooltipDirection = "UP";
        menu.style.gridArea = `page${page}`;
        menu.setAttribute("aria-label", `Macro page ${page}`);
        if (page === activePage) menu.id = "action-bar";
        menu.append(...slots.slice((page - 1) * 10, page * 10));
        fragment.append(menu);
    }
    nativeMenu.replaceWith(fragment);

    let group = bar.querySelector("#hotbar-controls-right");
    let button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "motoToggleVisibility";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Macro bar controls");
    group.dataset.tooltipDirection = "UP";
    group.append(bar.querySelector("[data-action=menu]"), button, group.querySelector("[data-action=lock]"));

    let edge = document.createElement("div");
    edge.className = "mmb-hover-area";
    edge.setAttribute("aria-hidden", "true");
    bar.prepend(edge);
}

export function installHotbar() {
    if (["monks-hotbar-expansion", "responsive-monks-hotbar"].some(id => game.modules.get(id)?.active)) {
        Hooks.once("ready", () => ui.notifications.warn("Disable Monk's Hotbar Expansion and Responsive Monk's Hotbar, then reload to use Moto's Macro Bar."));
        return;
    }

    CONFIG.ui.hotbar = class MotoMacroBar extends CONFIG.ui.hotbar {
        static DEFAULT_OPTIONS = {
            actions: {motoToggleVisibility: {buttons: [0, 2], handler: toggleVisibility}}
        };

        async _prepareContext(options) {
            let context = await super._prepareContext(options);
            if (!game.settings.get(MODULE_ID, "enabled")) return context;
            // Foundry retains the active ten in this.slots for the number keys.
            let slots = [];
            for (let page = 1; page <= 5; page++) {
                if (page === context.page) {
                    slots.push(...context.slots);
                    continue;
                }
                for (let {slot, macro} of game.user.getHotbarMacros(page)) {
                    slots.push({
                        slot, key: slot % 10, cssClass: macro ? "full" : "open",
                        img: macro?.img, tooltip: macro?.name,
                        ariaLabel: macro?.name ?? game.i18n.localize("HOTBAR.Empty")
                    });
                }
            }
            return {...context, slots, mmbExpanded: true};
        }

        async _onRender(context, options) {
            let bar = this.element;
            bar.classList.toggle("mmb-expanded", !!context.mmbExpanded);
            if (context.mmbExpanded) {
                expandBar(bar, context.page);
                applyPreferences();
            } else {
                stopFitting(bar);
                delete bar.dataset.mmbLayout;
                delete bar.dataset.mmbVisibility;
                bar.removeAttribute("data-mmb-reversed");
            }
            // Bind Foundry's native toggles and drag/drop to the final set of slots.
            await super._onRender(context, options);
        }

        _preClose(options) {
            stopFitting(this.element);
            return super._preClose(options);
        }
    };
}
