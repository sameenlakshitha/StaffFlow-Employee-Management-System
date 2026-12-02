const SUPABASE_URL = "https://lswkpukickzawgnzyjlx.supabase.co";
const API_KEY = "sb_publishable_J9FbDNi0Nh8Xz3IfViN7WQ_HDiUDRbJ";
const API_BASE = SUPABASE_URL + "/rest/v1";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, API_KEY);

async function apiRequest(path, method = "GET", body = null) {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error || !data.session) {
        window.location.replace("/html/login.html");
        throw new Error("Authentication required");
    }
    const headers = {
        "apikey": API_KEY,
        "Authorization": `Bearer ${data.session.access_token}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
    };
    const options = {
        method: method,
        headers: headers
    };
    if (body !== null) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(API_BASE + path, options);
    if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `HTTP Error: ${response.status}`);
    }
    const result = await response.text();
    return result ? JSON.parse(result) : null;
}
async function apiGet(path) {
    return apiRequest(path, "GET");
}
async function apiPost(path, body) {
    return apiRequest(path, "POST", body);
}
async function apiPatch(path, body) {
    return apiRequest(path, "PATCH", body);
}
async function apiDelete(path) {
    return apiRequest(path, "DELETE");
}