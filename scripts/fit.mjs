const regions = "#interface, #ui-middle, #ui-bottom, #ui-right, #players, #players-active, #sidebar, #sidebar-tabs, #chat-notifications, #chat-notifications .chat-log";
let currentBar;
let resized;
let mutated;
let watched = new Set();
let frame = 0;

function schedule() {
    if (currentBar && !frame) frame = requestAnimationFrame(update);
}

function watchRegions(bar, elements) {
    let next = new Set([bar, ...elements]);
    for (let element of [...next]) {
        for (let parent = element.parentElement; parent && !next.has(parent); parent = parent.parentElement) {
            next.add(parent);
        }
    }
    if (next.size === watched.size && [...next].every(element => watched.has(element))) return;
    resized.disconnect();
    mutated.disconnect();
    for (let element of next) {
        resized.observe(element);
        mutated.observe(element, {
            attributes: true,
            attributeFilter: element === bar ? ["class", "hidden"] : ["class", "hidden", "style"],
            childList: element !== bar && !element.matches(".chat-log")
        });
    }
    watched = next;
}

function visibleBounds(element) {
    if (!element || !element.getClientRects().length || getComputedStyle(element).visibility === "hidden") return;
    let rect = element.getBoundingClientRect();
    if (rect.width && (rect.height || element.id === "chat-notifications")) return rect;
}

function update() {
    frame = 0;
    let bar = currentBar;
    if (!bar?.isConnected) return;
    watchRegions(bar, document.querySelectorAll(regions));
    let parent = bar.parentElement;
    let scale = parent.getBoundingClientRect().width / parent.offsetWidth;
    if (!bar.offsetWidth || !scale) return;

    let left = 8;
    let right = document.documentElement.clientWidth - 8;
    for (let element of document.querySelectorAll("#players, #players-active, #sidebar, #sidebar-tabs")) {
        let rect = visibleBounds(element);
        if (!rect) continue;
        if (element.id.startsWith("players")) left = Math.max(left, rect.right + 8);
        else right = Math.min(right, rect.left - 8);
    }
    if (game.settings.get("core", "uiConfig").chatNotifications === "cards") {
        let panel = document.querySelector("#chat-notifications");
        if (panel?.querySelector(".chat-log:not([hidden])")) {
            let rect = visibleBounds(panel);
            if (rect) right = Math.min(right, rect.left - 8);
        }
    }

    let fit = Math.min(1, Math.max(0, right - left) / (bar.offsetWidth * scale));
    let rect = bar.getBoundingClientRect();
    let previousShift = parseFloat(bar.style.getPropertyValue("--mmb-shift")) || 0;
    let shift = previousShift + ((left + right - rect.left - rect.right) / 2) / scale;
    let screenScale = scale * (fit || 1);
    let inset = (document.documentElement.clientHeight - rect.bottom) / screenScale;
    let bottom = bar.offsetHeight + inset;
    let controls = bar.querySelector("#hotbar-controls-right");

    bar.style.setProperty("--mmb-fit", String(fit));
    bar.style.setProperty("--mmb-shift", `${shift}px`);
    bar.style.setProperty("--mmb-slide", `${bottom + 2 / screenScale}px`);
    bar.style.setProperty("--mmb-dock", `${bottom - controls.offsetTop - controls.offsetHeight - 4 / screenScale}px`);
    bar.style.setProperty("--mmb-edge", `${-inset}px`);
    bar.style.setProperty("--mmb-hit-height", `${8 / screenScale}px`);
}

export function stopFitting(bar) {
    if (!bar || currentBar !== bar) return;
    resized.disconnect();
    mutated.disconnect();
    watched.clear();
    window.removeEventListener("resize", schedule);
    document.removeEventListener("transitionend", onTransition, true);
    cancelAnimationFrame(frame);
    frame = 0;
    currentBar = undefined;
    for (let property of Array.from(bar.style)) {
        if (property.startsWith("--mmb-")) bar.style.removeProperty(property);
    }
}

function onTransition(event) {
    if (watched.has(event.target) && /^(transform|translate|width|left|right|margin)/.test(event.propertyName)) schedule();
}

export function fitHotbar(bar) {
    if (bar !== currentBar) {
        stopFitting(currentBar);
        currentBar = bar;
        resized = new ResizeObserver(schedule);
        mutated = new MutationObserver(records => {
            if (records.some(record => record.type === "attributes" ||
                [...record.addedNodes, ...record.removedNodes].some(node =>
                    node instanceof Element && (watched.has(node) || node.matches(regions) || node.querySelector(regions))))) schedule();
        });
        window.addEventListener("resize", schedule);
        document.addEventListener("transitionend", onTransition, true);
    }
    schedule();
}
