// Users ka data browser ke localStorage mein save hota hai.
// Ye file register.html aur dashboard.html dono use karte hain.
const USERS_KEY = "chaiUsers";

// NEW START: demo passwords (asli password yahan kabhi na likhein)
const ADMIN_PASSWORD = "admin123";
const USER_PASSWORD = "user1234";
// NEW END

const DUMMY_USERS = [
    { id: 1, name: "Ayesha Khan", email: "ayesha@example.com", phone: "0300 1112233", city: "lahore", chai: "masala", role: "Admin", access: "Full" },
    { id: 2, name: "Bilal Ahmed", email: "bilal@example.com", phone: "0301 2223344", city: "karachi", chai: "ginger", role: "Staff", access: "View only" },
    { id: 3, name: "Sana Malik", email: "sana@example.com", phone: "0302 3334455", city: "islamabad", chai: "cardamom", role: "Customer", access: "View only" },
    { id: 4, name: "Usman Ali", email: "usman@example.com", phone: "0303 4445566", city: "lahore", chai: "masala", role: "Customer", access: "View only" },
    { id: 5, name: "Hira Shah", email: "hira@example.com", phone: "0304 5556677", city: "peshawar", chai: "ginger", role: "Staff", access: "View only" },
    { id: 6, name: "Hamza Tariq", email: "hamza@example.com", phone: "0305 6667788", city: "karachi", chai: "masala", role: "Customer", access: "Blocked" }
];

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// NEW START: password ke baghair saved dummy users ko password do
function addMissingPasswords(users) {
    users.forEach((u) => {
        const isDummy = DUMMY_USERS.some((d) => d.id === u.id);
        if (isDummy && !u.password) {
            u.password = u.id === 1 ? ADMIN_PASSWORD : USER_PASSWORD;
        }
    });
    saveUsers(users);
    return users;
}
// NEW END

function loadUsers() {
    try {
        const saved = JSON.parse(localStorage.getItem(USERS_KEY));
        if (Array.isArray(saved) && saved.length) return addMissingPasswords(saved); // CHANGED
    } catch (e) {
        // kharab data ho to dummy data dobara load hoga
    }
    const copy = DUMMY_USERS.map((u) => ({ ...u }));
    return addMissingPasswords(copy); // CHANGED
}
