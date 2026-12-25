const SESSION_KEY = "chaiSession";

function currentUser() {
    const id = Number(sessionStorage.getItem(SESSION_KEY));
    return loadUsers().find((u) => u.id === id && u.access !== "Blocked") || null;
}

function login(email, password) {
    const mail = email.trim().toLowerCase();
    const user = loadUsers().find((u) => u.email.toLowerCase() === mail);

    if (!user || user.password !== password) return { error: "Incorrect email or password." };
    if (user.access === "Blocked") return { error: "Your account is blocked." };

    sessionStorage.setItem(SESSION_KEY, user.id);
    return { user };
}

function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    location.href = "login.html";
}

function requireAdmin() {
    const user = currentUser();
    if (!user || user.role !== "Admin") location.replace("login.html");
}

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