//Common functionalities across pages

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    mainContent.classList.toggle("expanded");
});

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("staffFlowTheme", theme);
}

const savedTheme = localStorage.getItem("staffFlowTheme") || "light";
applyTheme(savedTheme);

const globalSearch = document.querySelector(".search-box input");
if (globalSearch) {
    globalSearch.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            const searchValue = globalSearch.value.trim();
            if (searchValue !== "") {
                window.location.href =
                    `/html/employees.html?search=${encodeURIComponent(searchValue)}`;
            }
        }
    });
}