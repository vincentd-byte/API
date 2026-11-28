
const apiURL = "https://jsonplaceholder.typicode.com/users";

const loadButton = document.getElementById("loadButton");
const userContainer = document.getElementById("userContainer");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("searchInput");

let users = [];

async function getUsers() {
    statusText.textContent = "Loading users...";
    userContainer.innerHTML = "";

    try {
        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Failed to load users.");
        }

        users = await response.json();

        displayUsers(users);

        statusText.textContent = `${users.length} users loaded successfully.`;

    } catch (error) {
        statusText.textContent = error.message;
    }
}

function displayUsers(data) {
    userContainer.innerHTML = "";

    if (data.length === 0) {
        statusText.textContent = "No users found.";
        return;
    }

    data.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        const name = document.createElement("h3");
        name.textContent = user.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + user.email;

        const username = document.createElement("p");
        username.textContent = "Username: " + user.username;

        const city = document.createElement("p");
        city.textContent = "City: " + user.address.city;

        const company = document.createElement("p");
        company.textContent = "Company: " + user.company.name;

        card.append(name, email, username, city, company);
        userContainer.appendChild(card);
    });

    statusText.textContent = `Showing ${data.length} users.`;
}

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.username.toLowerCase().includes(searchTerm) ||
        user.address.city.toLowerCase().includes(searchTerm)
    );

    displayUsers(filteredUsers);
});

loadButton.addEventListener("click", getUsers);

getUsers();
