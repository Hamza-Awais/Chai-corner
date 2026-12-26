const KEYS = ["name", "email", "phone", "city", "gender", "chai", "role", "access"];
const form = document.getElementById("userForm");
const modal = new bootstrap.Modal(document.getElementById("userModal"));
let openId = null;

const byId = (id) => document.getElementById(id);
const esc = (text) => String(text || "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

// NEW START: graphs
const charts = {};

function drawChart(id, values) {
    const count = {};
    values.filter(Boolean).forEach((v) => (count[v] = (count[v] || 0) + 1));
    if (charts[id]) charts[id].destroy();
    charts[id] = new Chart(byId(id), {
        type: "bar",
        data: { labels: Object.keys(count), datasets: [{ data: Object.values(count), backgroundColor: "#C87A36" }] },
        options: {
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
        }
    });
}
// NEW END

function render() {
    const users = loadUsers();
    const search = byId("search").value.trim().toLowerCase();
    const role = byId("roleFilter").value;

    const stats = [
        ["Total users", users.length],
        ["Admins", users.filter((u) => u.role === "Admin").length],
        ["Staff", users.filter((u) => u.role === "Staff").length],
        ["Blocked", users.filter((u) => u.access === "Blocked").length]
    ];
    byId("stats").innerHTML = stats.map(([label, n]) =>
        `<div class="col-6 col-lg-3"><div class="stat p-3">${label}<strong>${n}</strong></div></div>`).join("");

    // NEW START: graphs
    drawChart("roleChart", users.map((u) => u.role));
    drawChart("cityChart", users.map((u) => u.city));
    drawChart("chaiChart", users.flatMap((u) => String(u.chai || "").split(", ")));
    // NEW END

    const list = users.filter((u) =>
        (!role || u.role === role) && (u.name + " " + u.email).toLowerCase().includes(search));

    byId("rows").innerHTML = list.map((u) => `
        <tr>
            <td>${esc(u.name)}</td>
            <td>${esc(u.email)}</td>
            <td>${esc(u.phone)}</td>
            <td class="text-capitalize">${esc(u.city)}</td>
            <td>${esc(u.role)}</td>
            <td><span class="badge ${u.access === "Blocked" ? "text-bg-danger" : "text-bg-secondary"}">${esc(u.access)}</span></td>
            <td><button class="btn btn-sm btn-outline-secondary" data-id="${u.id}">Open</button></td>
        </tr>`).join("") || '<tr><td colspan="7" class="text-center py-4">No users match your search.</td></tr>';
}

function setEditing(on) {
    byId("fields").disabled = !on;
    byId("editBtn").classList.toggle("d-none", on);
    byId("saveBtn").classList.toggle("d-none", !on);
    // Admin apna role ya access khud band na kar sake
    const self = openId === currentUser().id;
    form.elements.role.disabled = self;
    form.elements.access.disabled = self;
}

byId("rows").addEventListener("click", (e) => {
    const button = e.target.closest("[data-id]");
    if (!button) return;
    openId = Number(button.dataset.id);
    const user = loadUsers().find((u) => u.id === openId);
    KEYS.forEach((k) => (form.elements[k].value = user[k] || ""));
    byId("formError").classList.add("d-none");
    setEditing(false);
    modal.show();
});

byId("editBtn").addEventListener("click", () => setEditing(true));

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const users = loadUsers();
    const user = users.find((u) => u.id === openId);
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim().toLowerCase();
    let error = "";

    if (!name) error = "Name is required.";
    else if (users.some((u) => u.id !== openId && u.email.toLowerCase() === email)) error = "Another user already has this email.";

    if (error) {
        byId("formError").textContent = error;
        byId("formError").classList.remove("d-none");
        return;
    }

    KEYS.forEach((k) => (user[k] = form.elements[k].value.trim()));
    user.email = email;
    saveUsers(users);
    modal.hide();
    byId("notice").textContent = "Changes saved for " + name + ".";
    byId("notice").classList.remove("d-none");
    render();
});

byId("search").addEventListener("input", render);
byId("roleFilter").addEventListener("change", render);
render();
