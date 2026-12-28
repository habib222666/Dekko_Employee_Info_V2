/* DEKKO GLOBAL THEME CONTROLLER */
(function () {
    "use strict";

    const KEY = "dekkoDisplayTheme";

    function getTheme() {
        try {
            return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
        } catch (e) {
            return "light";
        }
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;

        const button = document.getElementById("dekkoThemeToggle");
        if (!button) return;

        const isBangla = window.DekkoLanguage?.get?.() === "bn";

        button.textContent = isBangla
            ? (theme === "dark" ? "☀ লাইট মোড" : "☾ ডার্ক মোড")
            : (theme === "dark" ? "☀ Light Mode" : "☾ Dark Mode");

        button.setAttribute("aria-label", isBangla
            ? (theme === "dark" ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন")
            : (theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"));
        button.setAttribute("aria-pressed", String(theme === "dark"));
    }

    function initTheme() {
        const button = document.getElementById("dekkoThemeToggle");
        if (!button) {
            console.error("Dekko theme button was not found.");
            return;
        }

        applyTheme(getTheme());

        button.addEventListener("click", function () {
            const next = getTheme() === "dark" ? "light" : "dark";

            try {
                localStorage.setItem(KEY, next);
            } catch (e) {
                console.warn("Theme preference could not be saved.", e);
            }

            applyTheme(next);
        });
    }


    document.addEventListener("dekko:languagechange", function () {
        applyTheme(getTheme());
    });

    initTheme();
})();
