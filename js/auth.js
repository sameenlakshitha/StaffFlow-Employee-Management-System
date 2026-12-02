async function login(email, password) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });
    if (error) {
        throw new Error(error.message);
    }
    return data;
}
async function logout() {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        throw new Error(error.message);
    }
    window.location.replace("/html/login.html");
}
async function checkSession() {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error || !data.session) {
        window.location.replace("/html/login.html");
        return null;
    }
    return data.session;
}

async function protectPage() {
    const session = await checkSession();
    if (session) {
        document.body.style.visibility = "visible";
    }
    return session;
}

async function handleLogout() {
    const confirmed = confirm("Are you sure you want to logout?");
    if (confirmed) {
        try {
            await logout();
        } catch (error) {
            alert(error.message);
        }
    }
}