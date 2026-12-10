// ===================================================
// Find My Lost Item - script.js
// Basic JavaScript only: arrays, functions, loops, if/else, DOM, events
// ===================================================

// ----- Fixed lists used in the forms and filters -----
const categories = [
  { name: "Electronics", icon: "📱" },
  { name: "Bags & Wallets", icon: "🎒" },
  { name: "Keys", icon: "🔑" },
  { name: "ID & Cards", icon: "🪪" },
  { name: "Books & Notes", icon: "📚" },
  { name: "Clothing", icon: "🧥" },
  { name: "Accessories", icon: "⌚" },
  { name: "Other", icon: "📦" }
];

const locations = [
  "Library",
  "Cafeteria",
  "Main Building",
  "Lecture Halls",
  "Computer Labs",
  "Sports Area",
  "Parking",
  "Student Activities",
  "Other"
];

const statusLabels = {
  lost: "🔴 Lost",
  found: "🟢 Found",
  returned: "🔵 Returned"
};

// ----- Saved reports -----
let items = loadItems();

// The item open in the details window
let currentItemId = null;

// Photos chosen in the forms (before the form is submitted)
const chosenImages = { lost: "", found: "" };

// ===================================================
// Helper functions
// ===================================================
function loadItems() {
  const saved = localStorage.getItem("items");
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

// Returns true if saving worked, false if the browser storage is full
function saveItems() {
  try {
    localStorage.setItem("items", JSON.stringify(items));
    return true;
  } catch (error) {
    return false;
  }
}

let lastId = 0;

function createId() {
  let id = Date.now();
  if (id <= lastId) {
    id = lastId + 1;
  }
  lastId = id;
  return id;
}

function getTodayString() {
  const today = new Date();
  let month = today.getMonth() + 1;
  let day = today.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return today.getFullYear() + "-" + month + "-" + day;
}

function formatDate(dateString) {
  const parts = dateString.split("-");
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function getCategoryIcon(categoryName) {
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name === categoryName) {
      return categories[i].icon;
    }
  }
  return "📦";
}

function findItem(id) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return items[i];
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

function createStatusLabel(status) {
  return createElement("span", statusLabels[status], "status status-" + status);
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
  }, 2800);
}

// ----- Form error helpers -----
function showError(inputId, message) {
  document.getElementById(inputId).classList.add("invalid");
  document.getElementById(inputId + "-error").textContent = message;
}

function clearError(inputId) {
  document.getElementById(inputId).classList.remove("invalid");
  document.getElementById(inputId + "-error").textContent = "";
}

// ===================================================
// Fill the drop-down lists with categories and locations
// ===================================================
function fillSelects() {
  const categorySelects = document.querySelectorAll(".category-select");
  for (let i = 0; i < categorySelects.length; i++) {
    for (let j = 0; j < categories.length; j++) {
      const option = createElement("option", categories[j].icon + " " + categories[j].name);
      option.value = categories[j].name;
      categorySelects[i].appendChild(option);
    }
  }

  const locationSelects = document.querySelectorAll(".location-select");
  for (let i = 0; i < locationSelects.length; i++) {
    for (let j = 0; j < locations.length; j++) {
      const option = createElement("option", locations[j]);
      option.value = locations[j];
      locationSelects[i].appendChild(option);
    }
  }
}

// ===================================================
// Navigation
// ===================================================
const navButtons = document.querySelectorAll(".nav-btn");

for (let i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {
    showSection(navButtons[i].dataset.section);
  });
}

const goButtons = document.querySelectorAll("[data-go]");
for (let i = 0; i < goButtons.length; i++) {
  goButtons[i].addEventListener("click", function () {
    showSection(goButtons[i].dataset.go);
  });
}

function showSection(sectionId) {
  const sections = document.querySelectorAll(".section");
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }
  for (let i = 0; i < navButtons.length; i++) {
    navButtons[i].classList.remove("active");
    navButtons[i].removeAttribute("aria-current");
  }
  document.getElementById(sectionId).classList.add("active");
  const button = document.querySelector('.nav-btn[data-section="' + sectionId + '"]');
  button.classList.add("active");
  button.setAttribute("aria-current", "page");
  window.scrollTo(0, 0);
}

// Statistic cards and "See all" links open Browse with a status filter
const statusLinks = document.querySelectorAll("[data-show-status]");
for (let i = 0; i < statusLinks.length; i++) {
  statusLinks[i].addEventListener("click", function () {
    resetFilters();
    document.getElementById("filter-status").value = statusLinks[i].dataset.showStatus;
    renderBrowse();
    showSection("browse");
  });
}

// ===================================================
// Item cards
// ===================================================
// The whole card is a button, so it works with mouse, keyboard and touch
function createItemCard(item) {
  const card = createElement("button", null, "item-card");
  card.type = "button";
  card.setAttribute("aria-label", item.name + ", " + item.status + ". Show details");
  card.addEventListener("click", function () {
    openDetails(item.id);
  });

  const imageBox = createElement("span", null, "item-image");
  if (item.image !== "") {
    const image = createElement("img");
    image.src = item.image;
    image.alt = "";
    imageBox.appendChild(image);
  } else {
    imageBox.appendChild(createElement("span", getCategoryIcon(item.category)));
  }
  imageBox.appendChild(createStatusLabel(item.status));
  card.appendChild(imageBox);

  const info = createElement("span", null, "item-info");
  info.appendChild(createElement("span", item.name, "item-name"));
  info.appendChild(createElement("span", getCategoryIcon(item.category) + " " + item.category, "item-meta"));
  info.appendChild(createElement("span", "📍 " + item.location, "item-meta"));
  info.appendChild(createElement("span", "📅 " + formatDate(item.date), "item-meta"));
  card.appendChild(info);

  return card;
}

function showEmpty(container, text) {
  container.appendChild(createElement("p", text, "empty-box"));
}

// ===================================================
// Home page
// ===================================================
function renderHome() {
  let lostCount = 0;
  let foundCount = 0;
  let returnedCount = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].status === "lost") lostCount++;
    if (items[i].status === "found") foundCount++;
    if (items[i].status === "returned") returnedCount++;
  }
  document.getElementById("count-total").textContent = items.length;
  document.getElementById("count-lost").textContent = lostCount;
  document.getElementById("count-found").textContent = foundCount;
  document.getElementById("count-returned").textContent = returnedCount;

  // The 3 newest items of each status. New items are at the end of the array,
  // so we loop backwards.
  renderRecent("lost", "recent-lost", "No lost items reported yet.");
  renderRecent("found", "recent-found", "No found items reported yet.");
}

function renderRecent(status, containerId, emptyText) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  let shown = 0;
  for (let i = items.length - 1; i >= 0 && shown < 3; i--) {
    if (items[i].status === status) {
      container.appendChild(createItemCard(items[i]));
      shown++;
    }
  }
  if (shown === 0) {
    showEmpty(container, emptyText);
  }
}

document.getElementById("home-search-form").addEventListener("submit", function (event) {
  event.preventDefault();
  resetFilters();
  document.getElementById("search-input").value = document.getElementById("home-search").value.trim();
  renderBrowse();
  showSection("browse");
});

// ===================================================
// Browse, search and filters
// ===================================================
const searchInput = document.getElementById("search-input");
const statusFilter = document.getElementById("filter-status");
const categoryFilter = document.getElementById("filter-category");
const locationFilter = document.getElementById("filter-location");

// Results update immediately while typing or choosing a filter
searchInput.addEventListener("input", renderBrowse);
statusFilter.addEventListener("change", renderBrowse);
categoryFilter.addEventListener("change", renderBrowse);
locationFilter.addEventListener("change", renderBrowse);

document.getElementById("clear-filters").addEventListener("click", function () {
  resetFilters();
  renderBrowse();
  showMessage("Filters cleared");
  searchInput.focus();
});

function resetFilters() {
  searchInput.value = "";
  statusFilter.value = "all";
  categoryFilter.value = "all";
  locationFilter.value = "all";
}

function matchesFilters(item) {
  const search = searchInput.value.trim().toLowerCase();
  if (search !== "" && item.name.toLowerCase().indexOf(search) === -1) {
    return false;
  }
  if (statusFilter.value !== "all" && item.status !== statusFilter.value) {
    return false;
  }
  if (categoryFilter.value !== "all" && item.category !== categoryFilter.value) {
    return false;
  }
  if (locationFilter.value !== "all" && item.location !== locationFilter.value) {
    return false;
  }
  return true;
}

function renderBrowse() {
  const list = document.getElementById("item-list");
  list.innerHTML = "";
  let shown = 0;

  // Newest first
  for (let i = items.length - 1; i >= 0; i--) {
    if (matchesFilters(items[i])) {
      list.appendChild(createItemCard(items[i]));
      shown++;
    }
  }

  let countText = "Showing " + shown + " of " + items.length + " items";
  if (shown === 1) {
    countText = "Showing 1 of " + items.length + " items";
  }
  document.getElementById("results-count").textContent = countText;

  if (items.length === 0) {
    showEmpty(list, "No items have been reported yet. Use \"Report Lost\" or \"Report Found\" to add the first one.");
  } else if (shown === 0) {
    showEmpty(list, "No items match your search. Try another word or click \"Clear filters\".");
  }
}

// ===================================================
// Report forms (the same code works for both "lost" and "found")
// ===================================================
const reportTypes = ["lost", "found"];

for (let i = 0; i < reportTypes.length; i++) {
  setupReportForm(reportTypes[i]);
}

function setupReportForm(type) {
  const form = document.getElementById(type + "-form");
  const dateInput = document.getElementById(type + "-date");

  // A date in the future is not possible: block it and suggest today
  dateInput.max = getTodayString();
  dateInput.value = getTodayString();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitReport(type);
  });

  form.addEventListener("reset", function () {
    // Wait until the browser has cleared the fields, then tidy up
    setTimeout(function () {
      clearFormErrors(type);
      removeImage(type);
      dateInput.value = getTodayString();
    }, 0);
  });

  // Remove the red error as soon as the user fixes a field
  const fields = ["name", "category", "description", "location", "date", "contact"];
  for (let i = 0; i < fields.length; i++) {
    const fieldId = type + "-" + fields[i];
    document.getElementById(fieldId).addEventListener("input", function () {
      clearError(fieldId);
    });
  }

  document.getElementById(type + "-image").addEventListener("change", function () {
    handleImage(type);
  });
}

function clearFormErrors(type) {
  const fields = ["name", "category", "description", "location", "date", "contact", "image"];
  for (let i = 0; i < fields.length; i++) {
    clearError(type + "-" + fields[i]);
  }
}

// Accepts an email (name@site.com) or a phone number (8 to 15 digits)
function isValidContact(text) {
  if (text.indexOf("@") !== -1) {
    const atPosition = text.indexOf("@");
    const dotPosition = text.lastIndexOf(".");
    return atPosition > 0 && dotPosition > atPosition + 1 && dotPosition < text.length - 1 && text.indexOf(" ") === -1;
  }

  let digits = 0;
  const allowed = "0123456789 +-()";
  for (let i = 0; i < text.length; i++) {
    if (allowed.indexOf(text[i]) === -1) {
      return false; // a letter or symbol that is not part of a phone number
    }
    if (text[i] >= "0" && text[i] <= "9") {
      digits++;
    }
  }
  return digits >= 8 && digits <= 15;
}

function submitReport(type) {
  const name = document.getElementById(type + "-name").value.trim();
  const category = document.getElementById(type + "-category").value;
  const description = document.getElementById(type + "-description").value.trim();
  const location = document.getElementById(type + "-location").value;
  const place = document.getElementById(type + "-place").value.trim();
  const date = document.getElementById(type + "-date").value;
  const contact = document.getElementById(type + "-contact").value.trim();

  clearFormErrors(type);
  let isValid = true;

  if (name === "") {
    showError(type + "-name", "Please enter the item name.");
    isValid = false;
  } else if (name.length < 2) {
    showError(type + "-name", "The item name is too short.");
    isValid = false;
  }

  if (category === "") {
    showError(type + "-category", "Please choose a category.");
    isValid = false;
  }

  if (description === "") {
    showError(type + "-description", "Please describe the item.");
    isValid = false;
  } else if (description.length < 10) {
    showError(type + "-description", "Please add a bit more detail (at least 10 characters).");
    isValid = false;
  }

  if (location === "") {
    showError(type + "-location", "Please choose the location.");
    isValid = false;
  }

  if (date === "") {
    showError(type + "-date", "Please choose the date.");
    isValid = false;
  } else if (date > getTodayString()) {
    showError(type + "-date", "The date cannot be in the future.");
    isValid = false;
  }

  if (contact === "") {
    showError(type + "-contact", "Please enter an email or phone number.");
    isValid = false;
  } else if (!isValidContact(contact)) {
    showError(type + "-contact", "Enter a valid email (name@example.com) or phone number (at least 8 digits).");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    const firstInvalid = document.querySelector("#" + type + "-form .invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
    return;
  }

  const newItem = {
    id: createId(),
    type: type,          // the kind of report: "lost" or "found" (never changes)
    status: type,        // the current status: "lost", "found" or "returned"
    name: name,
    category: category,
    description: description,
    location: location,
    place: place,
    date: date,
    contact: contact,
    image: chosenImages[type],
    reportedOn: getTodayString()
  };

  items.push(newItem);
  if (!saveItems()) {
    items.pop(); // undo, because it could not be saved
    showError(type + "-image", "The browser storage is full. Try again without a photo.");
    showMessage("Could not save the report. Storage is full.", true);
    return;
  }

  document.getElementById(type + "-form").reset();
  refreshAll();
  showSection("browse");
  resetFilters();
  renderBrowse();

  if (type === "lost") {
    showMessage("Your lost item report was published ✅");
  } else {
    showMessage("Thank you! The found item was published 🙌");
  }
}

// ===================================================
// Optional photo
// ===================================================
// The photo is made smaller (max 600px) so it fits in LocalStorage.
function handleImage(type) {
  const input = document.getElementById(type + "-image");
  clearError(type + "-image");

  if (input.files.length === 0) {
    removeImage(type);
    return;
  }

  const file = input.files[0];
  if (file.type.indexOf("image/") !== 0) {
    showError(type + "-image", "Please choose an image file (JPG, PNG...).");
    removeImage(type);
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showError(type + "-image", "The image is too large. Please choose one under 10 MB.");
    removeImage(type);
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const image = new Image();
    image.onload = function () {
      const maxSize = 600;
      let width = image.width;
      let height = image.height;
      if (width > maxSize || height > maxSize) {
        if (width > height) {
          height = Math.round(height * maxSize / width);
          width = maxSize;
        } else {
          width = Math.round(width * maxSize / height);
          height = maxSize;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(image, 0, 0, width, height);
      chosenImages[type] = canvas.toDataURL("image/jpeg", 0.7);

      const preview = document.getElementById(type + "-preview");
      preview.querySelector("img").src = chosenImages[type];
      preview.classList.remove("hidden");
    };
    image.onerror = function () {
      showError(type + "-image", "This image could not be opened. Please try another one.");
      removeImage(type);
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function removeImage(type) {
  chosenImages[type] = "";
  document.getElementById(type + "-image").value = "";
  document.getElementById(type + "-preview").classList.add("hidden");
}

const removeButtons = document.querySelectorAll(".remove-image");
for (let i = 0; i < removeButtons.length; i++) {
  removeButtons[i].addEventListener("click", function () {
    removeImage(removeButtons[i].dataset.type);
    showMessage("Photo removed");
  });
}

// ===================================================
// Item details window and status change
// ===================================================
const dialog = document.getElementById("details-dialog");

function openDetails(id) {
  const item = findItem(id);
  if (item === null) {
    return;
  }
  currentItemId = id;

  const imageBox = document.getElementById("details-image");
  imageBox.innerHTML = "";
  if (item.image !== "") {
    const image = createElement("img");
    image.src = item.image;
    image.alt = "Photo of " + item.name;
    imageBox.appendChild(image);
  } else {
    imageBox.appendChild(createElement("span", getCategoryIcon(item.category)));
  }

  const statusLabel = document.getElementById("details-status");
  statusLabel.textContent = statusLabels[item.status];
  statusLabel.className = "status status-" + item.status;

  document.getElementById("details-title").textContent = item.name;
  document.getElementById("details-description").textContent = item.description;
  document.getElementById("details-category").textContent = getCategoryIcon(item.category) + " " + item.category;

  let locationText = item.location;
  if (item.place !== "") {
    locationText = item.location + " — " + item.place;
  }
  document.getElementById("details-location").textContent = locationText;
  document.getElementById("details-date").textContent = formatDate(item.date);
  document.getElementById("details-contact").textContent = item.contact;
  document.getElementById("details-reported").textContent = formatDate(item.reportedOn) +
    " (reported as " + item.type + ")";

  if (item.type === "lost") {
    document.getElementById("details-location-label").textContent = "Last seen at";
    document.getElementById("details-date-label").textContent = "Date lost";
  } else {
    document.getElementById("details-location-label").textContent = "Found at";
    document.getElementById("details-date-label").textContent = "Date found";
  }

  // Highlight the current status button
  const statusButtons = document.querySelectorAll(".btn-status");
  for (let i = 0; i < statusButtons.length; i++) {
    if (statusButtons[i].dataset.status === item.status) {
      statusButtons[i].classList.add("current");
      statusButtons[i].setAttribute("aria-pressed", "true");
    } else {
      statusButtons[i].classList.remove("current");
      statusButtons[i].setAttribute("aria-pressed", "false");
    }
  }

  if (!dialog.open) {
    dialog.showModal();
  }
}

const statusButtons = document.querySelectorAll(".btn-status");
for (let i = 0; i < statusButtons.length; i++) {
  statusButtons[i].addEventListener("click", function () {
    changeStatus(statusButtons[i].dataset.status);
  });
}

function changeStatus(newStatus) {
  const item = findItem(currentItemId);
  if (item === null || item.status === newStatus) {
    return; // nothing to change
  }
  item.status = newStatus;
  saveItems();
  refreshAll();
  openDetails(item.id); // update the open window

  if (newStatus === "returned") {
    showMessage("Great news! \"" + item.name + "\" was returned to its owner 🎉");
  } else {
    showMessage("Status changed to " + newStatus);
  }
}

document.getElementById("close-details").addEventListener("click", function () {
  dialog.close();
});

// Clicking the dark area outside the window also closes it (Esc works too)
dialog.addEventListener("click", function (event) {
  if (event.target === dialog) {
    dialog.close();
  }
});

// ===================================================
// Start the app
// ===================================================
function refreshAll() {
  renderHome();
  renderBrowse();
}

fillSelects();
refreshAll();
