async function initializePage() {
    const session = await checkSession();
    if (!session) return;
    document.getElementById("settingsEmail").textContent =
        session.user.email || "N/A";
    const darkModeToggle = document.getElementById("darkModeToggle");
    darkModeToggle.checked =
        localStorage.getItem("staffFlowTheme") === "dark";
    darkModeToggle.addEventListener("change", () => {
        const theme = darkModeToggle.checked ? "dark" : "light";
        applyTheme(theme);
    });
}
initializePage();