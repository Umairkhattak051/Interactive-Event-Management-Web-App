// Initial Events
let events = [
    {
        name: "Muhammad Umair",
        date: "2026-02-15",
        description: "Official event organized by Muhammad Umair."
    },
    {
        name: "Muhammad Umair",
        date: "2025-01-10",
        description: "Special event hosted by Muhammad Umair."
    }
];

const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

// Display Events
function displayEvents(eventArray = events) {
    eventList.innerHTML = "";

    eventArray.sort((a, b) => new Date(a.date) - new Date(b.date));

    eventArray.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-tile");

        if (new Date(event.date) < new Date()) {
            card.classList.add("old-event");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <span>${new Date(event.date).toDateString()}</span>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Add Event
eventForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = eventName.value.trim();
    const date = eventDate.value;
    const description = eventDescription.value.trim();

    if (!name || !date || !description) {
        warning.textContent = "⚠ All fields are required!";
        return;
    }

    events.push({
        name: "Muhammad Umair",
        date,
        description
    });

    warning.textContent = "";
    displayEvents();
    eventForm.reset();
});

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

// Search
searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(query) ||
        event.date.includes(query)
    );

    displayEvents(filtered);
});

// Initial Load
displayEvents();
