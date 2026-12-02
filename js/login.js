
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const loginError = document.getElementById("loginError");
loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    loginButton.disabled = true;
    loginButton.textContent = "Signing in...";
    loginError.classList.add("d-none");
    try {
        await login(email, password);
        window.location.replace("/html/index.html");
    } catch (error) {
        loginError.textContent = error.message;
        loginError.classList.remove("d-none");
    } finally {
        loginButton.disabled = false;
        loginButton.innerHTML = 'Sign In <i class="bi bi-arrow-right"></i>';
    }
});
