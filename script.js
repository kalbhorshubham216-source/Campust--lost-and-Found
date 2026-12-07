const itemForm = document.getElementById("itemForm");
const itemsGrid = document.getElementById("itemsGrid");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");

let items = [];
try {
    items = JSON.parse(localStorage.getItem("campusItems")) || [];
} catch (e) {
    items = [];
}

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function displayItems() {
    itemsGrid.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();
    // YEH 2 LINES ADD KI GAYI HAIN (Error thik karne ke liye)
    const selectedType = filterType.value;
    const selectedCategory = filterCategory.value;

    const filteredItems = items.filter(item => {
        const matchesSearch =
            (item.title ?? "").toLowerCase().includes(searchText) ||
            (item.location ?? "").toLowerCase().includes(searchText) ||
            (item.description ?? "").toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "All" || item.type === selectedType;

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesType && matchesCategory;
    });

    if (filteredItems.length === 0) {
        itemsGrid.innerHTML =
            '<p class="empty-message">No items found!</p>';
        return;
    }

    filteredItems.forEach(item => {
        const card = document.createElement("div");
        card.className = "item-card";

        const title = document.createElement("h3");
        title.textContent = item.title;

        const status = document.createElement("span");
        status.className = "status " + (item.type ?? "").toLowerCase();
        status.textContent = item.type;

        card.appendChild(title);
        card.appendChild(status);

        const details = [
            ["Category", item.category],
            ["Location", item.location],
            ["Date", item.date],
            ["Description", item.description],
            ["Contact", item.contact]
        ];

        details.forEach(([label, value]) => {
            const p = document.createElement("p");
            p.textContent = label + ": " + value;
            card.appendChild(p);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            if (confirm("Are you sure you want to delete this report?")) {
                items = items.filter(i => i.id !== item.id);
                saveItems();
                displayItems();
            }
        });

        card.appendChild(deleteButton);
        itemsGrid.appendChild(card);
    });
}

// Submit new report
itemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newItem = {
        id: Date.now(),
        type: document.getElementById("type").value,
        category: document.getElementById("category").value,
        title: document.getElementById("title").value.trim(),
        location: document.getElementById("location").value.trim(),
        date: document.getElementById("date").value,
        description: document.getElementById("description").value.trim(),
        contact: document.getElementById("contact").value.trim()
    };

    items.push(newItem);

    saveItems();
    displayItems();

    itemForm.reset();

    alert("Report submitted successfully!");
});

// Search
searchInput.addEventListener("input", displayItems);

// Filters
filterType.addEventListener("change", displayItems);
filterCategory.addEventListener("change", displayItems);

// Load saved reports
displayItems();
