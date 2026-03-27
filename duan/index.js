const toggle = document.getElementById("toggle");
const root = document.documentElement;
const getTheme = () => root.getAttribute("data-theme") || "light";
const setTheme = (theme) => {
  root.setAttribute("data-theme", theme);

  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}

  toggle.textContent = theme === "dark" ? "🌞" : "🌙";
};
toggle.addEventListener("click", () => {
  const current = getTheme();
  const next = current === "light" ? "dark" : "light";
  setTheme(next);
});
setTheme(getTheme());
const media = window.matchMedia("(prefers-color-scheme: dark)");

media.addEventListener("change", (e) => {
  if (!localStorage.getItem("theme")) {
    setTheme(e.matches ? "dark" : "light");
  }
});