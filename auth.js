// NEW FILE: login, logout aur admin ki checking
// Is file se pehle users-store.js load honi chahiye.
const SESSION_KEY = "chaiSession";

function currentUser() {
    const id = Number(sessionStorage.getItem(SESSION_KEY));
    return loadUsers().find((u) => u.id === id && u.access !== "Blocked") || null;
}

// kamyabi par user return karta hai, warna error message
function login(email, password) {
    const mail = email.trim().toLowerCase();
    const user = loadUsers().find((u) => u.email.toLowerCase() === mail);

    if (!user || user.password !== password) return { error: "Email ya password ghalat hai." };
    if (user.access === "Blocked") return { error: "Aap ka account blocked hai." };

    sessionStorage.setItem(SESSION_KEY, user.id);
    return { user };
}

function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    location.href = "login.html";
}

// dashboard ke liye: admin na ho to login page par bhej do
function requireAdmin() {
    const user = currentUser();
    if (!user || user.role !== "Admin") location.replace("login.html");
}

// navbar: Dashboard sirf admin ko, aur Login ki jagah Logout
document.addEventListener("DOMContentLoaded", () => {
    const user = currentUser();

    document.querySelectorAll("[data-admin-only]").forEach((el) => {
        el.hidden = !user || user.role !== "Admin";
    });

    const link = document.querySelector("[data-auth-link]");
    if (link && user) {
        link.textContent = "Logout";
        link.addEventListener("click", (e) => {
            e.preventDefault();
            logout();
        });
    }
});
