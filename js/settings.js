async function initializePage() {
    const session = await checkSession();
    if (!session) return;
    document.getElementById("settingsEmail").textContent =
        session.user.email || "N/A";
}
initializePage();