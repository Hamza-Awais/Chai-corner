const SESSION_KEY = "chaiSession";

function currentUser() {
    const id = Number(localStorage.getItem(SESSION_KEY));
    return loadUsers().find((u) => u.id === id && u.access !== "Blocked") || null;
}

function login(email, password) {
    const mail = email.trim().toLowerCase();
    const user = loadUsers().find((u) => u.email.toLowerCase() === mail);

    // CHANGED: separate messages
    if (!user) return { error: "This email is not registered. Please register first, then log in." };
    if (user.password !== password) return { error: "Incorrect password." };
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
        link.textContent = "Logout";

        // NEW START: user icon with name below
        const profile = document.createElement("li");
        profile.style.cssText = "display:flex; flex-direction:column; align-items:center; font-size:13px; color:rgb(84,53,25);";
        profile.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0 15a9 9 0 0 1-6.5-2.800c1.300-2.200 3.800-3.200 6.500-3.200s5.200 1 6.500 3.200A9 9 0 0 1 12 21Z"/></svg><span></span>';
        profile.querySelector("span").textContent = user.name;
        link.parentElement.after(profile);
        // NEW END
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
