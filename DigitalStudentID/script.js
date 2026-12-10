// ===================================================
// Digital Student ID - script.js
// Basic JavaScript only: variables, arrays, functions, if/else, loops, DOM, events
// ===================================================

// A made-up university name for this demo project
const UNIVERSITY_NAME = "Horizon University";

const faculties = [
  "Faculty of Computer Science",
  "Faculty of Engineering",
  "Faculty of Business",
  "Faculty of Medicine",
  "Faculty of Arts",
  "Faculty of Law"
];

const years = ["First Year", "Second Year", "Third Year", "Fourth Year", "Fifth Year"];

// Sample student shown the first time the app is opened
const sampleStudent = {
  name: "Sara Mahmoud",
  studentId: "20231045",
  faculty: "Faculty of Computer Science",
  department: "Software Engineering",
  year: "Third Year",
  photo: ""                     // a photo is saved as a small image text (data URL)
};

// ----- Sample data for the quick-access pages -----
const scheduleData = [
  ["Sunday", "9:00 – 10:30 AM", "Human-Computer Interaction", "Hall B-101"],
  ["Sunday", "11:00 AM – 12:30 PM", "Database Systems", "Lab B-203"],
  ["Monday", "10:00 – 11:30 AM", "Software Engineering", "Hall B-104"],
  ["Tuesday", "9:00 – 10:30 AM", "Computer Networks", "Hall A-210"],
  ["Wednesday", "12:00 – 1:30 PM", "Web Development", "Lab B-205"],
  ["Thursday", "10:00 – 11:30 AM", "Technical Writing", "Hall C-002"]
];

const subjectData = [
  { code: "CS305", name: "Human-Computer Interaction", instructor: "Dr. Mona Ali", hours: 3 },
  { code: "CS310", name: "Database Systems", instructor: "Dr. Omar Nabil", hours: 3 },
  { code: "CS320", name: "Software Engineering", instructor: "Dr. Hana Youssef", hours: 3 },
  { code: "CS330", name: "Computer Networks", instructor: "Dr. Karim Adel", hours: 3 },
  { code: "CS340", name: "Web Development", instructor: "Eng. Laila Samir", hours: 2 },
  { code: "GE210", name: "Technical Writing", instructor: "Dr. Nour Hamdy", hours: 2 }
];

const serviceData = [
  { icon: "🗂️", name: "Student Affairs", text: "Registration, certificates and student ID cards.", place: "Building F, Room F-01" },
  { icon: "📚", name: "Central Library", text: "Borrow books, study rooms and printing.", place: "Building D" },
  { icon: "🏥", name: "Medical Unit", text: "First aid and a doctor on duty.", place: "Building F, Room F-05" },
  { icon: "💳", name: "Finance Office", text: "Tuition fees and payment receipts.", place: "Building C, Room C-12" },
  { icon: "💻", name: "IT Help Desk", text: "University email, Wi-Fi and password help.", place: "Building B, Room B-010" },
  { icon: "🧑‍🏫", name: "Academic Advising", text: "Help choosing courses and planning your study.", place: "Building A, Room A-115" }
];

// ----- Saved student data -----
let student = loadStudent();

// The photo chosen in the form (saved only when the user presses "Save Changes")
let formPhoto = student.photo;

// true when the form has changes that were not saved yet
let hasUnsavedChanges = false;

// ===================================================
// Saving and loading (LocalStorage)
// ===================================================
function loadStudent() {
  const saved = localStorage.getItem("student");
  if (saved === null) {
    return copyStudent(sampleStudent);
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return copyStudent(sampleStudent);
  }
}

// Returns true if saving worked, false if the browser storage is full
function saveStudent() {
  try {
    localStorage.setItem("student", JSON.stringify(student));
    return true;
  } catch (error) {
    return false;
  }
}

function copyStudent(source) {
  return {
    name: source.name,
    studentId: source.studentId,
    faculty: source.faculty,
    department: source.department,
    year: source.year,
    photo: source.photo
  };
}

// ===================================================
// Helper functions
// ===================================================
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

// "Sara Mahmoud" -> "SM"
function getInitials(name) {
  const parts = name.trim().split(" ");
  let initials = "";
  for (let i = 0; i < parts.length && initials.length < 2; i++) {
    if (parts[i] !== "") {
      initials = initials + parts[i][0].toUpperCase();
    }
  }
  return initials;
}

// Puts the photo (or the initials if there is no photo) into an element
function fillPhoto(element, photo, name) {
  element.innerHTML = "";
  if (photo !== "") {
    const image = createElement("img");
    image.src = photo;
    image.alt = "Photo of " + name;
    element.appendChild(image);
  } else {
    element.textContent = getInitials(name);
  }
}

// Writes the same text into every element with this class
function setTextForClass(className, text) {
  const elements = document.querySelectorAll("." + className);
  for (let i = 0; i < elements.length; i++) {
    elements[i].textContent = text;
  }
}

// e.g. in November 2026 -> "2026/2027", in March 2027 -> "2026/2027"
function getAcademicYear() {
  const today = new Date();
  let startYear = today.getFullYear();
  if (today.getMonth() < 8) {           // before September
    startYear = startYear - 1;
  }
  return startYear + "/" + (startYear + 1);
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
  // Warn before leaving the form with unsaved changes
  const profileIsOpen = document.getElementById("profile").classList.contains("active");
  if (profileIsOpen && sectionId !== "profile" && hasUnsavedChanges) {
    if (!confirm("You have unsaved changes. Leave without saving?")) {
      return;
    }
    fillForm(); // throw away the unsaved changes
  }

  const sections = document.querySelectorAll(".section");
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }
  document.getElementById(sectionId).classList.add("active");

  // The quick-access pages belong to the Dashboard tab
  let tabName = sectionId;
  if (sectionId === "schedule" || sectionId === "subjects" || sectionId === "services" || sectionId === "info") {
    tabName = "dashboard";
  }
  for (let i = 0; i < navButtons.length; i++) {
    if (navButtons[i].dataset.section === tabName) {
      navButtons[i].classList.add("active");
      navButtons[i].setAttribute("aria-current", "page");
    } else {
      navButtons[i].classList.remove("active");
      navButtons[i].removeAttribute("aria-current");
    }
  }
  window.scrollTo(0, 0);
}

// ===================================================
// Show the student's data everywhere on the page
// ===================================================
function renderStudent() {
  setTextForClass("university-name", UNIVERSITY_NAME);
  setTextForClass("name-text", student.name);
  setTextForClass("first-name", student.name.split(" ")[0]);
  setTextForClass("student-id-text", "ID " + student.studentId);
  setTextForClass("faculty-text", student.faculty);
  setTextForClass("department-text", student.department);
  setTextForClass("year-text", student.year);
  setTextForClass("academic-year", getAcademicYear());

  // The card shows the ID number without the "ID " word, in big monospace digits
  const cardNumbers = document.querySelectorAll(".id-card .student-id-text");
  for (let i = 0; i < cardNumbers.length; i++) {
    cardNumbers[i].textContent = student.studentId;
  }

  const photos = document.querySelectorAll(".photo-holder");
  for (let i = 0; i < photos.length; i++) {
    if (photos[i].id !== "form-photo") {
      fillPhoto(photos[i], student.photo, student.name);
    }
  }

  renderDetailsList(document.getElementById("details-list"));
  renderDetailsList(document.getElementById("info-list"));
  drawQrPattern(student.studentId);
}

function renderDetailsList(list) {
  list.innerHTML = "";
  const rows = [
    ["Full name", student.name],
    ["Student ID", student.studentId],
    ["University", UNIVERSITY_NAME],
    ["Faculty", student.faculty],
    ["Department", student.department],
    ["Academic year", student.year],
    ["Valid for", getAcademicYear()]
  ];
  for (let i = 0; i < rows.length; i++) {
    list.appendChild(createElement("dt", rows[i][0]));
    list.appendChild(createElement("dd", rows[i][1]));
  }
}

// ===================================================
// Decorative QR-style pattern
// It is NOT a real QR code. The pattern is made from the student ID,
// so every ID gets its own design, and the same ID always looks the same.
// ===================================================
function drawQrPattern(studentId) {
  const qr = document.getElementById("qr");
  qr.innerHTML = "";
  const size = 21;

  // A number made from the digits of the ID
  let seed = 7;
  for (let i = 0; i < studentId.length; i++) {
    seed = seed * 31 + Number(studentId[i]);
    seed = seed % 100000;
  }

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const cell = document.createElement("span");
      let isOn = false;

      if (isFinderPattern(row, col, size)) {
        isOn = isFinderDark(row, col, size);
      } else {
        // Simple calculation that mixes the position with the seed
        const value = (row * 17 + col * 31 + seed + row * col * 7) % 11;
        isOn = value < 5;
      }

      if (isOn) {
        cell.className = "on";
      }
      qr.appendChild(cell);
    }
  }
}

// The three big squares in the corners of a QR code (7 x 7 cells + 1 cell of space)
function isFinderPattern(row, col, size) {
  const top = row < 8;
  const left = col < 8;
  const right = col >= size - 8;
  const bottom = row >= size - 8;
  return (top && left) || (top && right) || (bottom && left);
}

function isFinderDark(row, col, size) {
  // Position inside the 7 x 7 square
  let r = row;
  let c = col;
  if (col >= size - 8) {
    c = col - (size - 7);
  }
  if (row >= size - 8) {
    r = row - (size - 7);
  }
  if (r < 0 || c < 0 || r > 6 || c > 6) {
    return false; // the white space around the square
  }
  const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
  const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
  return isBorder || isCenter;
}

// ===================================================
// Card interactions: flip, details, print
// ===================================================
const idCard = document.getElementById("id-card");

function flipCard() {
  idCard.classList.toggle("flipped");
  if (idCard.classList.contains("flipped")) {
    idCard.setAttribute("aria-label", "Student ID card, back side. Press to flip.");
  } else {
    idCard.setAttribute("aria-label", "Student ID card, front side. Press to flip.");
  }
}

idCard.addEventListener("click", flipCard);
document.getElementById("flip-btn").addEventListener("click", flipCard);

document.getElementById("details-btn").addEventListener("click", function () {
  const panel = document.getElementById("details-panel");
  const button = document.getElementById("details-btn");
  panel.classList.toggle("hidden");
  if (panel.classList.contains("hidden")) {
    button.textContent = "📋 Show Details";
    button.setAttribute("aria-expanded", "false");
  } else {
    button.textContent = "📋 Hide Details";
    button.setAttribute("aria-expanded", "true");
    panel.scrollIntoView({ block: "nearest" });
  }
});

// The browser's print window can also "Save as PDF"
document.getElementById("print-btn").addEventListener("click", function () {
  showMessage("Tip: choose \"Save as PDF\" in the print window to download the card.");
  window.print();
});

// ===================================================
// Edit profile
// ===================================================
const form = document.getElementById("profile-form");
const fieldIds = ["name-input", "id-input", "faculty-input", "department-input", "year-input"];

function fillSelect(selectId, options) {
  const select = document.getElementById(selectId);
  for (let i = 0; i < options.length; i++) {
    const option = createElement("option", options[i]);
    option.value = options[i];
    select.appendChild(option);
  }
}

// Puts the saved data into the form
function fillForm() {
  document.getElementById("name-input").value = student.name;
  document.getElementById("id-input").value = student.studentId;
  document.getElementById("faculty-input").value = student.faculty;
  document.getElementById("department-input").value = student.department;
  document.getElementById("year-input").value = student.year;
  formPhoto = student.photo;
  fillPhoto(document.getElementById("form-photo"), formPhoto, student.name);
  document.getElementById("photo-input").value = "";
  for (let i = 0; i < fieldIds.length; i++) {
    clearError(fieldIds[i]);
  }
  clearError("photo-input");
  hasUnsavedChanges = false;
}

function showError(inputId, message) {
  document.getElementById(inputId).classList.add("invalid");
  document.getElementById(inputId + "-error").textContent = message;
}

function clearError(inputId) {
  document.getElementById(inputId).classList.remove("invalid");
  document.getElementById(inputId + "-error").textContent = "";
}

// Any typing marks the form as changed and removes the red error of that field
for (let i = 0; i < fieldIds.length; i++) {
  const fieldId = fieldIds[i];
  document.getElementById(fieldId).addEventListener("input", function () {
    hasUnsavedChanges = true;
    clearError(fieldId);
  });
}

// Only letters (any language), spaces, dots, hyphens and apostrophes
function isValidName(name) {
  const notAllowed = "0123456789!@#$%^&*()_+=[]{};:\"\\|,<>/?~`";
  for (let i = 0; i < name.length; i++) {
    if (notAllowed.indexOf(name[i]) !== -1) {
      return false;
    }
  }
  return true;
}

function isOnlyDigits(text) {
  for (let i = 0; i < text.length; i++) {
    if (text[i] < "0" || text[i] > "9") {
      return false;
    }
  }
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  saveProfile();
});

function saveProfile() {
  const name = document.getElementById("name-input").value.trim();
  const studentId = document.getElementById("id-input").value.trim();
  const faculty = document.getElementById("faculty-input").value;
  const department = document.getElementById("department-input").value.trim();
  const year = document.getElementById("year-input").value;

  for (let i = 0; i < fieldIds.length; i++) {
    clearError(fieldIds[i]);
  }
  let isValid = true;

  if (name === "") {
    showError("name-input", "Please enter your full name.");
    isValid = false;
  } else if (name.length < 3 || name.indexOf(" ") === -1) {
    showError("name-input", "Please enter your first and last name.");
    isValid = false;
  } else if (!isValidName(name)) {
    showError("name-input", "The name can only contain letters and spaces.");
    isValid = false;
  }

  if (studentId === "") {
    showError("id-input", "Please enter your student ID.");
    isValid = false;
  } else if (!isOnlyDigits(studentId)) {
    showError("id-input", "The student ID can only contain numbers.");
    isValid = false;
  } else if (studentId.length < 6 || studentId.length > 10) {
    showError("id-input", "The student ID must be 6 to 10 digits long.");
    isValid = false;
  }

  if (faculty === "") {
    showError("faculty-input", "Please choose your faculty.");
    isValid = false;
  }

  if (department === "") {
    showError("department-input", "Please enter your department.");
    isValid = false;
  } else if (department.length < 2) {
    showError("department-input", "The department name is too short.");
    isValid = false;
  }

  if (year === "") {
    showError("year-input", "Please choose your academic year.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
    return;
  }

  const oldStudent = copyStudent(student);
  student.name = name;
  student.studentId = studentId;
  student.faculty = faculty;
  student.department = department;
  student.year = year;
  student.photo = formPhoto;

  if (!saveStudent()) {
    student = oldStudent; // undo, because it could not be saved
    showError("photo-input", "The photo is too large to save. Please choose a smaller one.");
    showMessage("Could not save. The browser storage is full.", true);
    return;
  }

  hasUnsavedChanges = false;
  renderStudent();
  showMessage("Profile saved. Your ID card has been updated ✅");
}

document.getElementById("undo-btn").addEventListener("click", function () {
  if (!hasUnsavedChanges) {
    showMessage("There are no changes to undo.");
    return;
  }
  fillForm();
  showMessage("Changes undone ↩");
});

// ----- Photo -----
// The photo is made smaller (max 300 px) so it fits in LocalStorage.
document.getElementById("photo-input").addEventListener("change", function () {
  const input = document.getElementById("photo-input");
  clearError("photo-input");
  if (input.files.length === 0) {
    return;
  }

  const file = input.files[0];
  if (file.type.indexOf("image/") !== 0) {
    showError("photo-input", "Please choose an image file (JPG or PNG).");
    input.value = "";
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showError("photo-input", "The image is too large. Please choose one under 10 MB.");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const image = new Image();
    image.onload = function () {
      const maxSize = 300;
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
      formPhoto = canvas.toDataURL("image/jpeg", 0.8);
      fillPhoto(document.getElementById("form-photo"), formPhoto, student.name);
      hasUnsavedChanges = true;
      showMessage("Photo ready. Press \"Save Changes\" to put it on your card.");
    };
    image.onerror = function () {
      showError("photo-input", "This image could not be opened. Please try another one.");
      input.value = "";
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
});

document.getElementById("remove-photo").addEventListener("click", function () {
  if (formPhoto === "") {
    showMessage("There is no photo to remove.");
    return;
  }
  formPhoto = "";
  document.getElementById("photo-input").value = "";
  fillPhoto(document.getElementById("form-photo"), "", student.name);
  hasUnsavedChanges = true;
  showMessage("Photo removed. Press \"Save Changes\" to update your card.");
});

// Warn before closing the browser tab with unsaved changes
window.addEventListener("beforeunload", function (event) {
  if (hasUnsavedChanges) {
    event.preventDefault();
    event.returnValue = "";
  }
});

// ===================================================
// Quick-access pages
// ===================================================
function renderSchedule() {
  const table = document.getElementById("schedule-table");
  for (let i = 0; i < scheduleData.length; i++) {
    const row = createElement("tr");
    for (let j = 0; j < scheduleData[i].length; j++) {
      row.appendChild(createElement("td", scheduleData[i][j]));
    }
    table.appendChild(row);
  }
}

function renderSubjects() {
  const list = document.getElementById("subject-list");
  for (let i = 0; i < subjectData.length; i++) {
    const tile = createElement("article", null, "tile");
    tile.appendChild(createElement("h2", subjectData[i].code + " · " + subjectData[i].name));
    tile.appendChild(createElement("p", "👤 " + subjectData[i].instructor));
    tile.appendChild(createElement("p", subjectData[i].hours + " credit hours", "tile-meta"));
    list.appendChild(tile);
  }
}

function renderServices() {
  const list = document.getElementById("service-list");
  for (let i = 0; i < serviceData.length; i++) {
    const tile = createElement("article", null, "tile");
    tile.appendChild(createElement("h2", serviceData[i].icon + " " + serviceData[i].name));
    tile.appendChild(createElement("p", serviceData[i].text));
    tile.appendChild(createElement("p", "📍 " + serviceData[i].place, "tile-meta"));
    list.appendChild(tile);
  }
}

// ===================================================
// Start the app
// ===================================================
fillSelect("faculty-input", faculties);
fillSelect("year-input", years);
renderSchedule();
renderSubjects();
renderServices();
renderStudent();
fillForm();
