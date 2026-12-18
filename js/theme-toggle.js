(() => {
  const root = document.documentElement;
  const toggle = document.querySelector(".theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  if (!(toggle instanceof HTMLButtonElement) || !(themeColor instanceof HTMLMetaElement)) {
    throw new Error("Theme toggle is missing its button or theme-color metadata.");
  }

  const updateToggle = (theme) => {
    const isDark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    toggle.title = `Switch to ${isDark ? "light" : "dark"} mode`;
    themeColor.content = isDark ? "#111827" : "#f7f9fc";
  };

  updateToggle(root.dataset.theme === "dark" ? "dark" : "light");

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    updateToggle(nextTheme);

    try {
      localStorage.setItem("rp-theme", nextTheme);
    } catch (error) {
      console.warn("Could not save the theme preference.", error);
    }
  });
})();
