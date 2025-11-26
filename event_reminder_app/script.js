// Request notification permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

const form = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");

// Load saved reminders
let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
renderReminders();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("eventName").value;
    const time = new Date(document.getElementById("eventTime").value);

    const reminder = { name, time: time.toString() };
    reminders.push(reminder);

    localStorage.setItem("reminders", JSON.stringify(reminders));
    scheduleReminder(reminder);
    renderReminders();

    form.reset();
});

function renderReminders() {
    eventList.innerHTML = "";
    reminders.forEach((rem, index) => {
        const li = document.createElement("li");
        li.textContent = rem.name + " - " + new Date(rem.time).toLocaleString();
        eventList.appendChild(li);
    });
}

function scheduleReminder(rem) {
    const eventTime = new Date(rem.time).getTime();
    const now = Date.now();
    const timeout = eventTime - now;

    if (timeout > 0) {
        setTimeout(() => {
            new Notification("Reminder", { body: rem.name });
        }, timeout);
    }
}

// Schedule all on load
reminders.forEach(scheduleReminder);
