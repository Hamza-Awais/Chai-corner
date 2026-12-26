const USERS_KEY = "chaiUsers";

const ADMIN_EMAIL = "admin@gmail.com"; // NEW
const ADMIN_PASSWORD = "admin123";

const DUMMY_USERS = [
    { id: 1, name: "Admin", email: ADMIN_EMAIL, phone: "0300 1112233", city: "lahore", chai: "masala", role: "Admin", access: "Full" },
    { id: 2, name: "Bilal Ahmed", email: "bilal@example.com", phone: "0301 2223344", city: "karachi", chai: "ginger", role: "Staff", access: "View only" },
    { id: 3, name: "Sana Malik", email: "sana@example.com", phone: "0302 3334455", city: "islamabad", chai: "cardamom", role: "Customer", access: "View only" },
    { id: 4, name: "Usman Ali", email: "usman@example.com", phone: "0303 4445566", city: "lahore", chai: "masala", role: "Customer", access: "View only" },
    { id: 5, name: "Hira Shah", email: "hira@example.com", phone: "0304 5556677", city: "peshawar", chai: "ginger", role: "Staff", access: "View only" },
    { id: 6, name: "Hamza Tariq", email: "hamza@example.com", phone: "0305 6667788", city: "karachi", chai: "masala", role: "Customer", access: "Blocked" }
];

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function addMissingPasswords(users) {
    // CHANGED: demo users are only dashboard data, they cannot log in
    users.forEach((u) => {
        const isDummy = DUMMY_USERS.some((d) => d.id === u.id);
        if (isDummy && u.id !== 1) delete u.password;
    });
    // NEW START: admin login always comes from this file
    let admin = users.find((u) => u.id === 1);
    if (!admin) {
        admin = { ...DUMMY_USERS[0] };
        users.unshift(admin);
    }
    if (admin.name === "Ayesha Khan") admin.name = "Admin";
    Object.assign(admin, { email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "Admin", access: "Full" });
    // NEW END
    saveUsers(users);
    return users;
}

function loadUsers() {
    try {
        const saved = JSON.parse(localStorage.getItem(USERS_KEY));
        if (Array.isArray(saved) && saved.length) return addMissingPasswords(saved);
    } catch (e) {
    }
    const copy = DUMMY_USERS.map((u) => ({ ...u }));
    return addMissingPasswords(copy);
}