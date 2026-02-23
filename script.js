const userContainer = document.getElementById("userContainer");
const errorMessage = document.getElementById("errorMessage");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
    userContainer.innerHTML = "";
    errorMessage.textContent = "";

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const users = await response.json();

        users.forEach(user => {
            const card = document.createElement("div");
            card.classList.add("userCard");

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Address:</strong> ${user.address.street}, 
                ${user.address.city}</p>
            `;

            userContainer.appendChild(card);
        });

    } catch (error) {
        errorMessage.textContent = "Failed to fetch data. Please check your internet connection.";
        console.error(error);
    }
}

reloadBtn.addEventListener("click", fetchUsers);

fetchUsers();