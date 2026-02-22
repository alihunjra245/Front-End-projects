const users = [
    { name: "Ali Hasnain", pic: "/15_Project_1/assests/101.jpg", bio: "silent chaos in a loud world | not for everyone" },
    { name: "M Akram", pic: "/15_Project_1/assests/102.jpg", bio: "main charachter energy| coffe> everything" },
    { name: "Hamza", pic: "/15_Project_1/assests/103.jpg", bio: "walking through dreams in doc martens | late night thinker" },
    { name: "Ahsan", pic: "/15_Project_1/assests/104.jpg", bio: "too glam to gove a damn | filer free soul" },
    { name: "Umer Aslam", pic: "/15_Project_1/assests/105.jpg", bio: "a little chaos, alot of art |just vibes" },
    { name: "Bilal", pic: "/15_Project_1/assests/106.jpg", bio: "don't text, just vibe |soft heart, sharp mind" }
];

// Get references once
const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".inp");

// Function to create a single card element
function createCard(user) {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.className = "bg-img";

    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    const content = document.createElement("div");
    content.className = "content";

    content.innerHTML = `<h3>${user.name}</h3><p>${user.bio}</p>`; // faster than appendChild

    card.append(img, blurredLayer, content);
    return card;
}

// Function to display multiple users
function showUsers(arr) {
    // Clear previous cards
    cardsContainer.innerHTML = "";

     if (arr.length === 0) {
        // Show "User not found"
        const msg = document.createElement("p");
        msg.textContent = "User not found";
        msg.style.color = "white";
        msg.style.fontSize = "18px";
        msg.style.fontWeight = "bold";
        msg.style.textAlign = "center";
        cardsContainer.appendChild(msg);
        return;
    }
    // Append all cards using a DocumentFragment for better performance
    const fragment = document.createDocumentFragment();
    arr.forEach(user => fragment.appendChild(createCard(user)));
    cardsContainer.appendChild(fragment);
}

// Initial display
showUsers(users);

// Search functionality
inp.addEventListener("input", () => {
    const value = inp.value.toLowerCase();
    const filteredUsers = users.filter(user => user.name.toLowerCase().startsWith(value));
    showUsers(filteredUsers);
});