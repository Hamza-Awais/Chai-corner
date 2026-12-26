const SESSION_KEY = "chaiSession";

function currentUser() {
    const id = Number(localStorage.getItem(SESSION_KEY));
    return loadUsers().find((u) => u.id === id && u.access !== "Blocked") || null;
}

function login(email, password) {
    const mail = email.trim().toLowerCase();
    const user = loadUsers().find((u) => u.email.toLowerCase() === mail);

    if (!user || user.password !== password) return { error: "Incorrect email or password." };
    if (user.access === "Blocked") return { error: "Your account is blocked." };

    localStorage.setItem(SESSION_KEY, user.id);
    return { user };
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
    location.href = "home.html"; // CHANGED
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
        link.textContent = "Logout (" + user.name + ")"; // CHANGED
        link.addEventListener("click", (e) => {
            e.preventDefault();
            logout();
        });
    }
});

// NEW START: page protection
(function () {
    const page = location.pathname.split("/").pop().replace(".html", "");
    const user = currentUser();

    if (!user && page !== "home" && page !== "" && page !== "login" && page !== "register") {
        location.replace("login.html");
    } else if (user && page === "login") {
        location.replace(user.role === "Admin" ? "dashboard.html" : "home.html");
    }
})();
// NEW END
