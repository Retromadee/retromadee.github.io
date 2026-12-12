// Paste your tip jar link here (Buy Me a Coffee, Ko-fi, GitHub Sponsors...)
// when it exists. Empty keeps the "not open yet" note on the page.
const SUPPORT_URL = "";
const SUPPORT_LABEL = "Buy me a coffee";

// The menu bar: rest the pointer on it and the hidden icons show at once;
// move off and they hide again. Same as Hidden Bar with "Wait before showing"
// set to Instantly and "Hide when the pointer leaves the menu bar" on.
const bar = document.querySelector(".bigbar");
const arrow = bar.querySelector(".bigbar__arrow");
const hidden = bar.querySelector(".bigbar__hidden");
const canHover = window.matchMedia("(hover: hover)").matches;

function setOpen(open) {
  bar.dataset.collapsed = open ? "false" : "true";
  arrow.setAttribute("aria-expanded", String(open));
  arrow.setAttribute("aria-label", open ? "Hide my apps" : "Show my apps");
  // Hidden icons should not take keyboard focus while they're out of sight.
  hidden.querySelectorAll("a").forEach((a) => (a.tabIndex = open || !canHover ? 0 : -1));
}

if (canHover) {
  setOpen(false);
  bar.addEventListener("pointerenter", () => setOpen(true));
  bar.addEventListener("pointerleave", () => {
    if (!bar.contains(document.activeElement) || document.activeElement === arrow) setOpen(false);
  });
  arrow.addEventListener("click", () => setOpen(bar.dataset.collapsed === "true"));
  bar.addEventListener("focusout", (event) => {
    if (!bar.contains(event.relatedTarget)) setOpen(false);
  });
} else {
  setOpen(true);
  document.getElementById("hint").textContent =
    "These are my apps. Tap one to jump to it.";
}

// A menu bar clock, like the real one.
const clock = document.getElementById("clock");
function tick() {
  clock.textContent = new Date().toLocaleString(undefined, {
    weekday: "short", hour: "numeric", minute: "2-digit",
  });
}
tick();
setInterval(tick, 15000);

if (SUPPORT_URL) {
  document.getElementById("support-status").textContent =
    "Pay what you like, from $1. Thank you.";
  const links = document.getElementById("support-links");
  const link = document.createElement("a");
  link.className = "button";
  link.href = SUPPORT_URL;
  link.textContent = SUPPORT_LABEL;
  links.prepend(link);
  links.querySelector(".button + .button, a[href$='issues/new']")?.classList.remove("button");
}
