// ===================================================
// QueueLess - script.js
// A local simulation of a virtual queue (no server).
// Basic JavaScript only: arrays, variables, functions, if/else, loops, DOM, events
// ===================================================

// ----- The services and how long one person takes (in minutes) -----
const services = [
  { key: "student", name: "Student Affairs", prefix: "S", icon: "🎓", minutes: 5, color: "#7c3aed" },
  { key: "admin", name: "University Administration", prefix: "A", icon: "🏛️", minutes: 8, color: "#1d4ed8" },
  { key: "cafeteria", name: "Cafeteria", prefix: "C", icon: "☕", minutes: 3, color: "#c2410c" },
  { key: "library", name: "Library", prefix: "L", icon: "📚", minutes: 4, color: "#0f766e" }
];

// ----- Queue data -----
// Every ticket ever taken is kept in this array (in the order it was taken).
// A ticket's status is one of: "waiting", "serving", "done", "cancelled".
let tickets = [];

// The last number given for each service, e.g. { student: 4, admin: 0, ... }
let lastNumbers = {};

// The ticket that was called most recently (shown in "Now Serving")
let lastCalledId = null;

// The ticket taken by the user on this page (shown in "Your Ticket")
let myTicketId = null;

loadQueue();

// ===================================================
// Saving and loading (LocalStorage)
// ===================================================
function saveQueue() {
  localStorage.setItem("queueless", JSON.stringify({
    tickets: tickets,
    lastNumbers: lastNumbers,
    lastCalledId: lastCalledId,
    myTicketId: myTicketId
  }));
}

function loadQueue() {
  resetData();
  const saved = localStorage.getItem("queueless");
  if (saved === null) {
    return;
  }
  try {
    const data = JSON.parse(saved);
    tickets = data.tickets;
    lastNumbers = data.lastNumbers;
    lastCalledId = data.lastCalledId;
    myTicketId = data.myTicketId;
  } catch (error) {
    resetData(); // broken data: start with an empty queue
  }
}

function resetData() {
  tickets = [];
  lastNumbers = {};
  for (let i = 0; i < services.length; i++) {
    lastNumbers[services[i].key] = 0;
  }
  lastCalledId = null;
  myTicketId = null;
}

// ===================================================
// Helper functions
// ===================================================
// Every ticket gets a unique id. If two tickets are created in the same
// millisecond, we add 1 so the ids are never equal.
let lastId = 0;

function createId() {
  let id = Date.now();
  if (id <= lastId) {
    id = lastId + 1;
  }
  lastId = id;
  return id;
}

function getService(key) {
  for (let i = 0; i < services.length; i++) {
    if (services[i].key === key) {
      return services[i];
    }
  }
  return null;
}

function findTicket(id) {
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].id === id) {
      return tickets[i];
    }
  }
  return null;
}

// Turns service "student" and number 4 into "S-004"
function makeCode(serviceKey, number) {
  let text = String(number);
  while (text.length < 3) {
    text = "0" + text;
  }
  return getService(serviceKey).prefix + "-" + text;
}

// All waiting tickets of one service, in order
function getWaiting(serviceKey) {
  const result = [];
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].status === "waiting" && tickets[i].service === serviceKey) {
      result.push(tickets[i]);
    }
  }
  return result;
}

// The ticket currently at the counter of one service (or null)
function getServing(serviceKey) {
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].status === "serving" && tickets[i].service === serviceKey) {
      return tickets[i];
    }
  }
  return null;
}

function countAllWaiting() {
  let count = 0;
  for (let i = 0; i < tickets.length; i++) {
    if (tickets[i].status === "waiting") {
      count++;
    }
  }
  return count;
}

// How many waiting people are in front of this ticket
function getPeopleAhead(ticket) {
  const waiting = getWaiting(ticket.service);
  for (let i = 0; i < waiting.length; i++) {
    if (waiting[i].id === ticket.id) {
      return i;
    }
  }
  return 0;
}

// Estimated minutes for a ticket: everyone ahead of you,
// plus the person at the counter now (if there is one).
function estimateWait(serviceKey, peopleAhead) {
  let people = peopleAhead;
  if (getServing(serviceKey) !== null) {
    people = people + 1;
  }
  return people * getService(serviceKey).minutes;
}

// The waiting time for someone who takes a new ticket now
function estimateNewTicketWait(serviceKey) {
  return estimateWait(serviceKey, getWaiting(serviceKey).length);
}

function formatMinutes(minutes) {
  if (minutes === 0) {
    return "No wait";
  }
  if (minutes < 60) {
    return "~" + minutes + " min";
  }
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return "~" + hours + " h " + rest + " min";
}

// Busy level of a line, shown with icon + word + color
function getLevel(waitingCount, busyLimit, fullLimit) {
  if (waitingCount === 0) {
    return { text: "🟢 No wait", className: "level-empty" };
  }
  if (waitingCount < busyLimit) {
    return { text: "🔵 Normal", className: "level-normal" };
  }
  if (waitingCount < fullLimit) {
    return { text: "🟠 Busy", className: "level-busy" };
  }
  return { text: "🔴 Very busy", className: "level-full" };
}

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined && text !== null) {
    element.textContent = text;
  }
  if (className) {
    element.className = className;
  }
  return element;
}

// ----- Feedback message (toast) -----
let toastTimer;

function showMessage(text, isError) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  if (isError) {
    toast.classList.add("error");
  } else {
    toast.classList.remove("error");
  }
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

// ===================================================
// Dashboard
// ===================================================
function renderDashboard() {
  // Now serving
  const nowServing = document.getElementById("now-serving");
  const lastCalled = findTicket(lastCalledId);
  if (lastCalled !== null && lastCalled.status === "serving") {
    nowServing.textContent = lastCalled.code;
    document.getElementById("now-serving-service").textContent =
      lastCalled.name + " · " + getService(lastCalled.service).name;
  } else {
    nowServing.textContent = "—";
    document.getElementById("now-serving-service").textContent = "No one is at a counter right now";
  }

  // Total waiting
  const totalWaiting = countAllWaiting();
  document.getElementById("total-waiting").textContent = totalWaiting;

  // Average estimated waiting time for a new ticket (all services)
  let totalMinutes = 0;
  for (let i = 0; i < services.length; i++) {
    totalMinutes = totalMinutes + estimateNewTicketWait(services[i].key);
  }
  const average = Math.round(totalMinutes / services.length);
  const averageBox = document.getElementById("average-wait");
  averageBox.textContent = average;
  averageBox.appendChild(createElement("span", "min", "unit"));

  // Overall status
  const level = getLevel(totalWaiting, 6, 15);
  const statusPill = document.getElementById("overall-status");
  statusPill.textContent = level.text;
  statusPill.className = "status-pill " + level.className;

  let statusText = "No waiting, come right in!";
  if (totalWaiting > 0 && totalWaiting < 6) {
    statusText = "The queue is moving normally.";
  } else if (totalWaiting >= 6 && totalWaiting < 15) {
    statusText = "Busy right now, expect some waiting.";
  } else if (totalWaiting >= 15) {
    statusText = "Very busy. Your number saves you standing in line!";
  }
  document.getElementById("overall-status-text").textContent = statusText;

  renderServiceCards();
}

function renderServiceCards() {
  const container = document.getElementById("service-cards");
  container.innerHTML = "";

  for (let i = 0; i < services.length; i++) {
    const service = services[i];
    const waitingCount = getWaiting(service.key).length;
    const serving = getServing(service.key);

    const card = createElement("article", null, "service-card");
    card.style.setProperty("--service-color", service.color);

    const head = createElement("div", null, "service-card-head");
    const icon = createElement("span", service.icon, "icon");
    icon.setAttribute("aria-hidden", "true");
    head.appendChild(icon);
    head.appendChild(createElement("h3", service.name));
    card.appendChild(head);

    card.appendChild(createElement("p", "Now serving", "service-now"));
    let servingText = "—";
    if (serving !== null) {
      servingText = serving.code;
    }
    card.appendChild(createElement("p", servingText, "service-number"));

    const stats = createElement("p", null, "service-stats");
    const waitingText = createElement("span", "Waiting: ");
    waitingText.appendChild(createElement("strong", String(waitingCount)));
    const timeText = createElement("span", "Wait: ");
    timeText.appendChild(createElement("strong", formatMinutes(estimateNewTicketWait(service.key))));
    stats.appendChild(waitingText);
    stats.appendChild(timeText);
    card.appendChild(stats);

    const level = getLevel(waitingCount, 4, 8);
    card.appendChild(createElement("span", level.text, "badge " + level.className));

    container.appendChild(card);
  }
}

// ===================================================
// Take a queue number
// ===================================================
const ticketForm = document.getElementById("ticket-form");
const nameInput = document.getElementById("user-name");

// Create one big radio button per service
function createServiceOptions() {
  const container = document.getElementById("service-options");
  for (let i = 0; i < services.length; i++) {
    const label = createElement("label", null, "service-option");
    const radio = createElement("input");
    radio.type = "radio";
    radio.name = "service";
    radio.value = services[i].key;
    radio.addEventListener("change", function () {
      document.getElementById("service-options").classList.remove("invalid");
      document.getElementById("service-error").textContent = "";
      updateWaitPreview();
    });

    const box = createElement("span");
    const icon = createElement("span", services[i].icon, "option-icon");
    icon.setAttribute("aria-hidden", "true");
    box.appendChild(icon);
    box.appendChild(createElement("span", services[i].name));

    label.appendChild(radio);
    label.appendChild(box);
    container.appendChild(label);
  }
}

function getSelectedService() {
  const radios = document.querySelectorAll('input[name="service"]');
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

// Shows the waiting time BEFORE the user takes a number
function updateWaitPreview() {
  const preview = document.getElementById("wait-preview");
  const serviceKey = getSelectedService();
  if (serviceKey === "") {
    preview.textContent = "Choose a service to see the current waiting time.";
    return;
  }
  const waitingCount = getWaiting(serviceKey).length;
  let peopleText = waitingCount + " people are waiting";
  if (waitingCount === 0) {
    peopleText = "Nobody is waiting";
  } else if (waitingCount === 1) {
    peopleText = "1 person is waiting";
  }
  preview.textContent = "⏱ " + getService(serviceKey).name + ": " + peopleText +
    ". Estimated wait: " + formatMinutes(estimateNewTicketWait(serviceKey)) + ".";
}

nameInput.addEventListener("input", function () {
  nameInput.classList.remove("invalid");
  document.getElementById("user-name-error").textContent = "";
});

ticketForm.addEventListener("submit", function (event) {
  event.preventDefault();
  takeNumber();
});

function takeNumber() {
  const name = nameInput.value.trim();
  const serviceKey = getSelectedService();
  let isValid = true;

  nameInput.classList.remove("invalid");
  document.getElementById("user-name-error").textContent = "";
  document.getElementById("service-options").classList.remove("invalid");
  document.getElementById("service-error").textContent = "";

  if (name === "") {
    nameInput.classList.add("invalid");
    document.getElementById("user-name-error").textContent = "Please enter your name.";
    isValid = false;
  } else if (name.length < 2) {
    nameInput.classList.add("invalid");
    document.getElementById("user-name-error").textContent = "Your name must be at least 2 characters.";
    isValid = false;
  }

  if (serviceKey === "") {
    document.getElementById("service-options").classList.add("invalid");
    document.getElementById("service-error").textContent = "Please choose the service you need.";
    isValid = false;
  }

  // Prevent the same person from taking two numbers for the same service
  if (isValid) {
    for (let i = 0; i < tickets.length; i++) {
      const ticket = tickets[i];
      const isActive = ticket.status === "waiting" || ticket.status === "serving";
      if (isActive && ticket.service === serviceKey && ticket.name.toLowerCase() === name.toLowerCase()) {
        nameInput.classList.add("invalid");
        document.getElementById("user-name-error").textContent =
          name + " already has ticket " + ticket.code + " for " + getService(serviceKey).name + ".";
        isValid = false;
        break;
      }
    }
  }

  if (!isValid) {
    showMessage("Please check the form.", true);
    if (nameInput.classList.contains("invalid")) {
      nameInput.focus();
    } else {
      document.querySelector('input[name="service"]').focus();
    }
    return;
  }

  // Create the ticket
  lastNumbers[serviceKey] = lastNumbers[serviceKey] + 1;
  const newTicket = {
    id: createId(),
    code: makeCode(serviceKey, lastNumbers[serviceKey]),
    name: name,
    service: serviceKey,
    status: "waiting",
    time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  };
  tickets.push(newTicket);
  myTicketId = newTicket.id;
  saveQueue();

  ticketForm.reset();
  refreshAll();
  showMessage("Your number is " + newTicket.code + ". We'll keep your place in line! 🎫");

  // Move the user's attention to their new ticket
  document.getElementById("your-ticket").scrollIntoView({ block: "start" });
}

// ===================================================
// Your ticket
// ===================================================
function renderMyTicket() {
  const ticket = findTicket(myTicketId);
  const ticketBox = document.getElementById("ticket");
  const emptyBox = document.getElementById("no-ticket");

  if (ticket === null) {
    ticketBox.classList.add("hidden");
    emptyBox.classList.remove("hidden");
    return;
  }

  ticketBox.classList.remove("hidden");
  emptyBox.classList.add("hidden");

  const service = getService(ticket.service);
  document.getElementById("ticket-number").textContent = ticket.code;
  document.getElementById("ticket-name").textContent = ticket.name;
  document.getElementById("ticket-service").textContent = service.icon + " " + service.name;
  document.getElementById("ticket-time").textContent = ticket.time;

  const status = document.getElementById("ticket-status");
  const cancelButton = document.getElementById("cancel-ticket");
  const newButton = document.getElementById("new-ticket");

  if (ticket.status === "waiting") {
    const ahead = getPeopleAhead(ticket);
    const minutes = estimateWait(ticket.service, ahead);
    if (ahead === 0) {
      status.textContent = "⏳ You are next in line!";
    } else {
      status.textContent = "⏳ Waiting";
    }
    status.className = "ticket-status status-waiting";
    document.getElementById("ticket-ahead").textContent = ahead;
    document.getElementById("ticket-wait").textContent = formatMinutes(minutes);
    cancelButton.classList.remove("hidden");
    newButton.classList.add("hidden");
  } else if (ticket.status === "serving") {
    status.textContent = "✅ It's your turn! Go to the " + service.name + " counter.";
    status.className = "ticket-status status-serving";
    document.getElementById("ticket-ahead").textContent = "0";
    document.getElementById("ticket-wait").textContent = "Now";
    cancelButton.classList.add("hidden");
    newButton.classList.add("hidden");
  } else if (ticket.status === "done") {
    status.textContent = "✔ Served. Thank you for using QueueLess!";
    status.className = "ticket-status status-done";
    document.getElementById("ticket-ahead").textContent = "—";
    document.getElementById("ticket-wait").textContent = "—";
    cancelButton.classList.add("hidden");
    newButton.classList.remove("hidden");
  } else {
    status.textContent = "✖ This ticket was cancelled";
    status.className = "ticket-status status-cancelled";
    document.getElementById("ticket-ahead").textContent = "—";
    document.getElementById("ticket-wait").textContent = "—";
    cancelButton.classList.add("hidden");
    newButton.classList.remove("hidden");
  }
}

document.getElementById("cancel-ticket").addEventListener("click", function () {
  cancelTicket(myTicketId);
});

document.getElementById("new-ticket").addEventListener("click", function () {
  document.getElementById("take-number").scrollIntoView({ block: "start" });
  nameInput.focus();
});

function cancelTicket(id) {
  const ticket = findTicket(id);
  if (ticket === null || ticket.status !== "waiting") {
    return;
  }
  if (!confirm("Cancel ticket " + ticket.code + " (" + ticket.name + ")?\nThis place in the line will be lost.")) {
    return;
  }
  ticket.status = "cancelled";
  saveQueue();
  refreshAll();
  showMessage("Ticket " + ticket.code + " was cancelled.");
}

// ===================================================
// Waiting list
// ===================================================
const listFilter = document.getElementById("list-filter");

function createFilterOptions() {
  for (let i = 0; i < services.length; i++) {
    const option = createElement("option", services[i].name);
    option.value = services[i].key;
    listFilter.appendChild(option);
  }
}

listFilter.addEventListener("change", renderWaitingList);

function renderWaitingList() {
  const table = document.getElementById("waiting-table");
  table.innerHTML = "";
  let shown = 0;

  for (let i = 0; i < tickets.length; i++) {
    const ticket = tickets[i];
    if (ticket.status !== "waiting") {
      continue;
    }
    if (listFilter.value !== "all" && ticket.service !== listFilter.value) {
      continue;
    }
    shown++;

    const ahead = getPeopleAhead(ticket);
    const service = getService(ticket.service);
    const row = createElement("tr");
    if (ticket.id === myTicketId) {
      row.className = "my-row";
    }

    // Position inside its own service line (1 = next)
    row.appendChild(createElement("td", "#" + (ahead + 1)));
    const codeCell = createElement("td", ticket.code, "code-cell");
    codeCell.style.color = service.color;
    row.appendChild(codeCell);
    row.appendChild(createElement("td", ticket.name));
    row.appendChild(createElement("td", service.icon + " " + service.name));
    row.appendChild(createElement("td", formatMinutes(estimateWait(ticket.service, ahead))));

    const actionCell = createElement("td");
    const cancelButton = createElement("button", "Cancel", "btn-small");
    cancelButton.type = "button";
    cancelButton.setAttribute("aria-label", "Cancel ticket " + ticket.code + " of " + ticket.name);
    cancelButton.addEventListener("click", function () {
      cancelTicket(ticket.id);
    });
    actionCell.appendChild(cancelButton);
    row.appendChild(actionCell);

    table.appendChild(row);
  }

  if (shown === 0) {
    const row = createElement("tr");
    let text = "Nobody is waiting. 🎉";
    if (listFilter.value !== "all") {
      text = "Nobody is waiting for " + getService(listFilter.value).name + ".";
    }
    const cell = createElement("td", text, "empty-cell");
    cell.colSpan = 6;
    row.appendChild(cell);
    table.appendChild(row);
  }
}

// ===================================================
// Staff panel (simulation)
// ===================================================
function renderCallButtons() {
  const container = document.getElementById("call-buttons");
  container.innerHTML = "";

  for (let i = 0; i < services.length; i++) {
    const service = services[i];
    const waitingCount = getWaiting(service.key).length;

    const button = createElement("button", null, "call-btn");
    button.type = "button";
    button.style.setProperty("--service-color", service.color);
    button.appendChild(createElement("span", "📢 Call Next: " + service.name));
    button.appendChild(createElement("span", waitingCount + " waiting", "call-count"));
    button.addEventListener("click", function () {
      callNext(service.key);
    });
    container.appendChild(button);
  }
}

function callNext(serviceKey) {
  const service = getService(serviceKey);
  const current = getServing(serviceKey);
  const waiting = getWaiting(serviceKey);

  // The person at the counter has finished
  if (current !== null) {
    current.status = "done";
  }

  if (waiting.length === 0) {
    saveQueue();
    refreshAll();
    if (current !== null) {
      showMessage(current.code + " finished. Nobody else is waiting for " + service.name + ".");
    } else {
      showMessage("Nobody is waiting for " + service.name + ".", true);
    }
    return;
  }

  // The first waiting person goes to the counter
  const next = waiting[0];
  next.status = "serving";
  lastCalledId = next.id;
  saveQueue();
  refreshAll();

  // Small animation so the change is noticed
  const nowServing = document.getElementById("now-serving");
  nowServing.classList.remove("flash");
  void nowServing.offsetWidth; // restarts the animation
  nowServing.classList.add("flash");

  if (next.id === myTicketId) {
    showMessage("🔔 " + next.code + ", it's YOUR turn! Please go to the " + service.name + " counter.");
  } else {
    showMessage("📢 Now serving " + next.code + " (" + next.name + ") at " + service.name + ".");
  }
}

document.getElementById("reset-queue").addEventListener("click", function () {
  if (tickets.length === 0) {
    showMessage("The queue is already empty.");
    return;
  }
  if (!confirm("Reset the whole queue?\nAll tickets will be deleted and numbers will start again from 001.")) {
    return;
  }
  resetData();
  saveQueue();
  refreshAll();
  showMessage("The queue was reset. ⟲");
});

// ===================================================
// Start the app
// ===================================================
function refreshAll() {
  renderDashboard();
  renderMyTicket();
  renderWaitingList();
  renderCallButtons();
  updateWaitPreview();
}

createServiceOptions();
createFilterOptions();
refreshAll();
