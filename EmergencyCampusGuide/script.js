// ===================================================
// Emergency Campus Guide - script.js
// Basic JavaScript only: arrays, functions, loops, if/else, DOM, events
// ===================================================

// ----- Campus locations -----
// x and y are the marker position on the map, in percent (0 = left/top, 100 = right/bottom).
// days: 0 = Sunday ... 6 = Saturday. open/close use 24-hour time.
// A place with alwaysOpen: true is open 24 hours, 7 days a week.
const locations = [
  {
    id: "engineering", name: "Faculty of Engineering", type: "faculty", icon: "🏗️",
    building: "Building A", floor: "Ground – 4th floor",
    description: "Lecture halls, department offices and the dean's office of the Faculty of Engineering.",
    hoursText: "Sun – Thu, 8:00 AM – 5:00 PM", days: [0, 1, 2, 3, 4], open: 8, close: 17,
    x: 13, y: 24
  },
  {
    id: "computer-science", name: "Faculty of Computer Science", type: "faculty", icon: "💻",
    building: "Building B", floor: "Ground – 3rd floor",
    description: "Lecture halls, teaching assistants' offices and the student help desk of Computer Science.",
    hoursText: "Sun – Thu, 8:00 AM – 5:00 PM", days: [0, 1, 2, 3, 4], open: 8, close: 17,
    x: 44, y: 24
  },
  {
    id: "business", name: "Faculty of Business", type: "faculty", icon: "📊",
    building: "Building C", floor: "Ground – 3rd floor",
    description: "Lecture halls and offices of the Faculty of Business Administration.",
    hoursText: "Sun – Thu, 8:00 AM – 5:00 PM", days: [0, 1, 2, 3, 4], open: 8, close: 17,
    x: 80, y: 24
  },
  {
    id: "computer-labs", name: "Computer Labs", type: "lab", icon: "🖥️",
    building: "Building B", floor: "2nd floor (Labs 201 – 206)",
    description: "Six computer labs for practical sessions. Bring your student ID to enter.",
    hoursText: "Sun – Thu, 9:00 AM – 6:00 PM", days: [0, 1, 2, 3, 4], open: 9, close: 18,
    x: 56, y: 30
  },
  {
    id: "science-labs", name: "Science Laboratories", type: "lab", icon: "🧪",
    building: "Building A", floor: "1st floor",
    description: "Physics and chemistry labs. Lab coats and safety glasses are required.",
    hoursText: "Sun – Thu, 9:00 AM – 3:00 PM", days: [0, 1, 2, 3, 4], open: 9, close: 15,
    x: 27, y: 30
  },
  {
    id: "library", name: "Central Library", type: "service", icon: "📚",
    building: "Building D", floor: "Ground – 2nd floor",
    description: "Books, quiet study rooms, computers and printing. Silent zone on the 2nd floor.",
    hoursText: "Sat – Thu, 8:00 AM – 8:00 PM", days: [6, 0, 1, 2, 3, 4], open: 8, close: 20,
    x: 20, y: 64
  },
  {
    id: "cafeteria", name: "Cafeteria", type: "service", icon: "☕",
    building: "Building E", floor: "Ground floor",
    description: "Hot meals, sandwiches, drinks and seating for about 200 students.",
    hoursText: "Sun – Thu, 7:30 AM – 6:00 PM", days: [0, 1, 2, 3, 4], open: 7.5, close: 18,
    x: 80, y: 64
  },
  {
    id: "student-affairs", name: "Student Affairs", type: "service", icon: "🗂️",
    building: "Building F", floor: "Ground floor, Room F-01",
    description: "Registration, student ID cards, certificates and general student requests.",
    hoursText: "Sun – Thu, 9:00 AM – 2:00 PM", days: [0, 1, 2, 3, 4], open: 9, close: 14,
    x: 43, y: 64
  },
  {
    id: "medical", name: "Medical Unit", type: "emergency", icon: "🏥",
    building: "Building F", floor: "Ground floor, Room F-05",
    description: "First aid and a doctor on duty. Go here for injuries, fainting or feeling unwell.",
    hoursText: "Open 24 hours, every day", alwaysOpen: true,
    x: 57, y: 64, phone: "Ext. 1111"
  },
  {
    id: "security", name: "Security Office", type: "emergency", icon: "🛡️",
    building: "Main Gate", floor: "Ground floor",
    description: "Campus security, lost and found, and help for lost students or visitors.",
    hoursText: "Open 24 hours, every day", alwaysOpen: true,
    x: 61, y: 92, phone: "Ext. 2222"
  },
  {
    id: "assembly", name: "Emergency Assembly Point", type: "emergency", icon: "🚩",
    building: "Main Square (outdoors)", floor: "Outdoors",
    description: "Meeting point during fire alarms and evacuations. Wait here until staff say it is safe.",
    hoursText: "Always available", alwaysOpen: true,
    x: 19, y: 85
  }
];

const typeNames = {
  faculty: "Faculty",
  lab: "Laboratory",
  service: "Service",
  emergency: "Emergency"
};

// ----- Emergency contacts -----
// National numbers in Egypt are real. Campus extensions are EXAMPLES:
// replace them with your university's real numbers.
const contacts = [
  { name: "Ambulance", note: "National emergency number", number: "123", canCall: true },
  { name: "Fire Department", note: "National emergency number", number: "180", canCall: true },
  { name: "Police", note: "National emergency number", number: "122", canCall: true },
  { name: "Campus Medical Unit", note: "Building F, ground floor", number: "Ext. 1111", canCall: false },
  { name: "Campus Security", note: "Main Gate", number: "Ext. 2222", canCall: false }
];

// ----- Emergency guides -----
const emergencies = [
  {
    id: "medical", title: "Medical Emergency", icon: "🚑", hint: "Injury, fainting, illness",
    steps: [
      "Stay calm and make sure the area is safe for you and the person.",
      "Call the Medical Unit (Ext. 1111) or an ambulance (123).",
      "Do not move the injured person unless they are in danger.",
      "Stay with the person and send someone to guide the medical team to you."
    ],
    call: "123", callLabel: "Call Ambulance 123", mapId: "medical"
  },
  {
    id: "fire", title: "Fire Emergency", icon: "🔥", hint: "Fire, smoke, fire alarm",
    steps: [
      "Shout \"Fire!\" and press the nearest fire alarm.",
      "Leave the building by the nearest exit. Do NOT use elevators.",
      "If there is smoke, stay low and cover your nose and mouth.",
      "Go to the Emergency Assembly Point in the Main Square.",
      "Call the fire department (180) and do not go back inside."
    ],
    call: "180", callLabel: "Call Fire 180", mapId: "assembly"
  },
  {
    id: "lost", title: "Lost Student", icon: "🧭", hint: "You or someone is lost",
    steps: [
      "If you are lost, stay calm and stay in a safe, open place.",
      "Use the Campus Map in this app to find where you are.",
      "Go to the Security Office at the Main Gate, or ask any staff member.",
      "If a friend is missing, tell Security (Ext. 2222) their name and what they are wearing."
    ],
    call: "", callLabel: "", mapId: "security"
  },
  {
    id: "security", title: "Security Emergency", icon: "🛡️", hint: "Fight, theft, danger",
    steps: [
      "Move away from the danger to a safe place.",
      "Do not try to stop the person yourself.",
      "Call Campus Security (Ext. 2222) or the police (122).",
      "Tell them where you are and describe what you saw."
    ],
    call: "122", callLabel: "Call Police 122", mapId: "security"
  }
];

// ===================================================
// Helper functions
// ===================================================
function findLocation(id) {
  for (let i = 0; i < locations.length; i++) {
    if (locations[i].id === id) {
      return locations[i];
    }
  }
  return null;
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

// Is the place open right now?
function isOpenNow(location) {
  if (location.alwaysOpen) {
    return true;
  }
  const now = new Date();
  const today = now.getDay();
  const hour = now.getHours() + now.getMinutes() / 60; // e.g. 14:30 -> 14.5

  let openToday = false;
  for (let i = 0; i < location.days.length; i++) {
    if (location.days[i] === today) {
      openToday = true;
    }
  }
  return openToday && hour >= location.open && hour < location.close;
}

function createOpenBadge(location) {
  if (isOpenNow(location)) {
    return createElement("span", "● Open now", "open-badge open-yes");
  }
  return createElement("span", "● Closed now", "open-badge open-no");
}

// Building / Floor / Hours as a small list
function createInfoList(location) {
  const list = createElement("dl", null, "info-list");
  list.appendChild(createElement("dt", "Building"));
  list.appendChild(createElement("dd", location.building));
  list.appendChild(createElement("dt", "Floor"));
  list.appendChild(createElement("dd", location.floor));
  list.appendChild(createElement("dt", "Hours"));
  const hours = createElement("dd", location.hoursText + " ");
  hours.appendChild(createOpenBadge(location));
  list.appendChild(hours);
  if (location.phone) {
    list.appendChild(createElement("dt", "Phone"));
    list.appendChild(createElement("dd", location.phone));
  }
  return list;
}

function createMapButton(locationId, text) {
  const button = createElement("button", text, "btn btn-map btn-small");
  button.type = "button";
  button.addEventListener("click", function () {
    showOnMap(locationId);
  });
  return button;
}

function createCallLink(number, label) {
  const link = createElement("a", label, "btn btn-call btn-small");
  link.href = "tel:" + number;
  return link;
}

// ===================================================
// Navigation
// ===================================================
const tabs = document.querySelectorAll(".tab");

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    showSection(tabs[i].dataset.section);
  });
}

const goButtons = document.querySelectorAll("[data-go]");
for (let i = 0; i < goButtons.length; i++) {
  goButtons[i].addEventListener("click", function () {
    showSection(goButtons[i].dataset.go);
  });
}

// Quick-access buttons that open a place directly on the map
const locationButtons = document.querySelectorAll("[data-show-location]");
for (let i = 0; i < locationButtons.length; i++) {
  locationButtons[i].addEventListener("click", function () {
    showOnMap(locationButtons[i].dataset.showLocation);
  });
}

function showSection(sectionId) {
  const sections = document.querySelectorAll(".section");
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }
  for (let i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
    tabs[i].removeAttribute("aria-current");
  }
  document.getElementById(sectionId).classList.add("active");
  const tab = document.querySelector('.tab[data-section="' + sectionId + '"]');
  tab.classList.add("active");
  tab.setAttribute("aria-current", "page");
  window.scrollTo(0, 0);
}

// ===================================================
// Home page
// ===================================================
function renderContacts() {
  const list = document.getElementById("contact-list");
  for (let i = 0; i < contacts.length; i++) {
    const contact = contacts[i];
    const item = createElement("li");

    const name = createElement("span", contact.name, "contact-name");
    name.appendChild(createElement("small", contact.note));
    item.appendChild(name);

    if (contact.canCall) {
      const link = createElement("a", "📞 " + contact.number, "call-link");
      link.href = "tel:" + contact.number;
      link.setAttribute("aria-label", "Call " + contact.name + ", " + contact.number);
      item.appendChild(link);
    } else {
      item.appendChild(createElement("span", contact.number, "ext-label"));
    }
    list.appendChild(item);
  }
}

function renderImportantLocations() {
  const list = document.getElementById("important-list");
  const importantIds = ["medical", "security", "assembly", "student-affairs", "library"];

  for (let i = 0; i < importantIds.length; i++) {
    const location = findLocation(importantIds[i]);
    const item = createElement("li");

    const name = createElement("span", location.icon + " " + location.name, "contact-name");
    name.appendChild(createElement("small", location.building + " · " + location.floor));
    item.appendChild(name);

    const button = createMapButton(location.id, "📍 Map");
    button.setAttribute("aria-label", "Show " + location.name + " on the map");
    item.appendChild(button);
    list.appendChild(item);
  }
}

// The home search box opens the Locations page with the results
document.getElementById("home-search-form").addEventListener("submit", function (event) {
  event.preventDefault();
  searchInput.value = document.getElementById("home-search").value.trim();
  renderLocations();
  showSection("locations");
});

// ===================================================
// Emergency section
// ===================================================
function renderEmergencyButtons() {
  const container = document.getElementById("emergency-buttons");
  for (let i = 0; i < emergencies.length; i++) {
    const emergency = emergencies[i];
    const button = createElement("button", null, "emergency-btn");
    button.type = "button";
    button.dataset.id = emergency.id;
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", "guide");

    const icon = createElement("span", emergency.icon, "emergency-icon");
    icon.setAttribute("aria-hidden", "true");
    button.appendChild(icon);
    button.appendChild(createElement("span", emergency.title));
    button.appendChild(createElement("small", emergency.hint));

    button.addEventListener("click", function () {
      showGuide(emergency.id);
    });
    container.appendChild(button);
  }
}

function showGuide(emergencyId) {
  let emergency = null;
  for (let i = 0; i < emergencies.length; i++) {
    if (emergencies[i].id === emergencyId) {
      emergency = emergencies[i];
    }
  }
  if (emergency === null) {
    return;
  }

  // Highlight the chosen button
  const buttons = document.querySelectorAll(".emergency-btn");
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.id === emergencyId) {
      buttons[i].classList.add("active");
      buttons[i].setAttribute("aria-expanded", "true");
    } else {
      buttons[i].classList.remove("active");
      buttons[i].setAttribute("aria-expanded", "false");
    }
  }

  document.getElementById("guide-title").textContent = emergency.icon + " " + emergency.title + ": what to do";

  const steps = document.getElementById("guide-steps");
  steps.innerHTML = "";
  for (let i = 0; i < emergency.steps.length; i++) {
    steps.appendChild(createElement("li", emergency.steps[i]));
  }

  const actions = document.getElementById("guide-actions");
  actions.innerHTML = "";
  if (emergency.call !== "") {
    actions.appendChild(createCallLink(emergency.call, "📞 " + emergency.callLabel));
  }
  const place = findLocation(emergency.mapId);
  actions.appendChild(createMapButton(place.id, "📍 Show " + place.name + " on map"));

  const guide = document.getElementById("guide");
  guide.classList.remove("hidden");
  guide.scrollIntoView({ block: "start" });
  guide.focus({ preventScroll: true }); // screen readers start reading the steps
}

// ===================================================
// Locations list and search
// ===================================================
const searchInput = document.getElementById("location-search");

// Results update while the user is typing
searchInput.addEventListener("input", renderLocations);

function renderLocations() {
  const list = document.getElementById("location-list");
  list.innerHTML = "";
  const search = searchInput.value.trim().toLowerCase();
  let shown = 0;

  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];
    if (search !== "" && location.name.toLowerCase().indexOf(search) === -1) {
      continue;
    }
    list.appendChild(createLocationCard(location));
    shown++;
  }

  if (search === "") {
    document.getElementById("results-count").textContent = "Showing all " + locations.length + " locations";
  } else {
    document.getElementById("results-count").textContent =
      shown + " result" + (shown === 1 ? "" : "s") + " for \"" + searchInput.value.trim() + "\"";
  }

  if (shown === 0) {
    list.appendChild(createElement("p",
      "No location found. Try a shorter word like \"lab\", \"library\" or \"medical\".", "empty-box"));
  }
}

function createLocationCard(location) {
  const card = createElement("article", null, "location-card type-" + location.type);

  const head = createElement("div", null, "location-head");
  const icon = createElement("span", location.icon, "location-icon");
  icon.setAttribute("aria-hidden", "true");
  head.appendChild(icon);
  const titleBox = createElement("div");
  titleBox.appendChild(createElement("h3", location.name));
  titleBox.appendChild(createElement("span", typeNames[location.type], "type-badge"));
  head.appendChild(titleBox);
  card.appendChild(head);

  card.appendChild(createInfoList(location));
  card.appendChild(createElement("p", location.description, "location-description"));

  const actions = createElement("div", null, "card-actions");
  const mapButton = createMapButton(location.id, "📍 Show on map");
  mapButton.setAttribute("aria-label", "Show " + location.name + " on the map");
  actions.appendChild(mapButton);
  card.appendChild(actions);

  return card;
}

// ===================================================
// Campus map
// ===================================================
function renderMarkers() {
  const container = document.getElementById("map-markers");
  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];
    const marker = createElement("button", location.icon, "marker type-" + location.type);
    marker.type = "button";
    marker.dataset.id = location.id;
    marker.style.left = location.x + "%";
    marker.style.top = location.y + "%";
    marker.setAttribute("aria-label", location.name + " (" + typeNames[location.type] + ")");
    marker.title = location.name;
    marker.addEventListener("click", function () {
      selectLocation(location.id);
    });
    container.appendChild(marker);
  }
}

function selectLocation(id) {
  const location = findLocation(id);
  if (location === null) {
    return;
  }

  // Highlight the selected marker
  const markers = document.querySelectorAll(".marker");
  for (let i = 0; i < markers.length; i++) {
    if (markers[i].dataset.id === id) {
      markers[i].classList.add("selected");
      markers[i].setAttribute("aria-pressed", "true");
    } else {
      markers[i].classList.remove("selected");
      markers[i].setAttribute("aria-pressed", "false");
    }
  }

  // Fill the details panel
  const panel = document.getElementById("map-details");
  panel.innerHTML = "";

  const badgeHolder = createElement("div", null, "type-" + location.type);
  badgeHolder.appendChild(createElement("span", typeNames[location.type], "type-badge"));
  panel.appendChild(badgeHolder);
  panel.appendChild(createElement("h2", location.icon + " " + location.name));
  panel.appendChild(createElement("p", location.description, "location-description"));
  panel.appendChild(createInfoList(location));

  const actions = createElement("div", null, "card-actions");
  if (location.id === "medical") {
    actions.appendChild(createCallLink("123", "📞 Ambulance 123"));
  }
  if (location.id === "security") {
    actions.appendChild(createCallLink("122", "📞 Police 122"));
  }
  const listButton = createElement("button", "🔎 All locations", "btn btn-light btn-small");
  listButton.type = "button";
  listButton.addEventListener("click", function () {
    searchInput.value = "";
    renderLocations();
    showSection("locations");
  });
  actions.appendChild(listButton);
  panel.appendChild(actions);
}

// Opens the map and selects a place (used by "Show on map" buttons)
function showOnMap(id) {
  showSection("map");
  selectLocation(id);

  // On small screens the details are below the map: scroll so the marker and details are visible
  if (window.innerWidth <= 960) {
    document.getElementById("campus-map").scrollIntoView({ block: "start" });
  }
  document.getElementById("map-details").focus({ preventScroll: true });
}

// ===================================================
// Start the app
// ===================================================
renderContacts();
renderImportantLocations();
renderEmergencyButtons();
renderLocations();
renderMarkers();
