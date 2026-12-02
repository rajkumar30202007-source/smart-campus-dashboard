const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const label = toggle.querySelector(".theme-label");
const clubBoxes = document.querySelectorAll('input[name="club"]');
const clubStatus = document.querySelector("#club-status");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  toggle.setAttribute("aria-pressed", String(dark));
  label.textContent = dark ? "Light mode" : "Dark mode";
}

// Sync the button with the theme set by the inline <head> script
applyTheme(root.getAttribute("data-theme") || "light");

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (error) {
    /* storage unavailable: the theme still works for this visit */
  }
});

// Follow the system setting until the person makes their own choice
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (error) {}
  if (!saved) applyTheme(event.matches ? "dark" : "light");
});

// Announce how many clubs have been joined
clubBoxes.forEach((box) => {
  box.addEventListener("change", () => {
    const count = [...clubBoxes].filter((item) => item.checked).length;
    clubStatus.textContent =
      count === 0 ? "No clubs joined yet." : `You have joined ${count} ${count === 1 ? "club" : "clubs"}.`;
  });
});
