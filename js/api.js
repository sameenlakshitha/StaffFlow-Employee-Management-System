//Backend API communication

const API_BASE = "https://your-api-domain.com/api/EmployeeApp";
const HEADERS = {
    "Content-Type": "application/json"
};
async function apiGet(path) {
    const response = await fetch(API_BASE + path);
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}
async function apiPost(path, body) {
    const response = await fetch(API_BASE + path, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify(body)
    });
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}
async function apiPut(path, body) {
    const response = await fetch(API_BASE + path, {
        method: "PUT",
        headers: HEADERS,
        body: JSON.stringify(body)
    });
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}
async function apiDelete(path) {
    const response = await fetch(API_BASE + path, {
        method: "DELETE"
    });
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
}
