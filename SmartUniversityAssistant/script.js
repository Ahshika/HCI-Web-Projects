// ===================================================
// Smart University Assistant - script.js
// Basic JavaScript only: arrays, functions, loops, if/else, DOM, events
// ===================================================

// ----- Saved data (LocalStorage keeps it after a page refresh) -----
let subjects = loadData("subjects");
let lectures = loadData("lectures");
let exams = loadData("exams");
let assignments = loadData("assignments");
let profile = loadProfile();

// The id of the subject being edited (null = we are adding a new subject)
let editingSubjectId = null;

// Days of the week in the order shown in the schedule
const weekDays = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// ===================================================
// Helper functions
// ===================================================
function loadData(key) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return []; // broken data: start with an empty list
  }
}

function loadProfile() {
  const saved = localStorage.getItem("profile");
  if (saved === null) {
    return { name: "", semester: "" };
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return { name: "", semester: "" };
  }
}

function saveData() {
  localStorage.setItem("subjects", JSON.stringify(subjects));
  localStorage.setItem("lectures", JSON.stringify(lectures));
  localStorage.setItem("exams", JSON.stringify(exams));
  localStorage.setItem("assignments", JSON.stringify(assignments));
  localStorage.setItem("profile", JSON.stringify(profile));
}

// Every item gets a unique id. If two items are created in the same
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

// Today's date as "YYYY-MM-DD" (same format as <input type="date">)
function getTodayString() {
  const today = new Date();
  let month = today.getMonth() + 1;
  let day = today.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return today.getFullYear() + "-" + month + "-" + day;
}

// Turns "2026-12-05" into a Date object at local midnight
function toDate(dateString) {
  const parts = dateString.split("-");
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

// Turns "2026-12-05" into "Sat, Dec 5, 2026"
function formatDate(dateString) {
  return toDate(dateString).toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric"
  });
}

// Number of days from today until the given date (negative = in the past)
function daysUntil(dateString) {
  const oneDay = 24 * 60 * 60 * 1000;
  const difference = toDate(dateString) - toDate(getTodayString());
  return Math.round(difference / oneDay);
}

// Turns "14:30" into "2:30 PM"
function formatTime(time) {
  const parts = time.split(":");
  let hour = Number(parts[0]);
  let period = "AM";
  if (hour >= 12) {
    period = "PM";
  }
  if (hour > 12) {
    hour = hour - 12;
  }
  if (hour === 0) {
    hour = 12;
  }
  return hour + ":" + parts[1] + " " + period;
}

function getTodayName() {
  const names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return names[new Date().getDay()];
}

function getSubjectName(subjectId) {
  for (let i = 0; i < subjects.length; i++) {
    if (subjects[i].id === subjectId) {
      return subjects[i].name;
    }
  }
  return "Unknown subject";
}

// Returns a new array without the item that has this id
function removeById(list, id) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].id !== id) {
      result.push(list[i]);
    }
  }
  return result;
}

// Small helper to create an element with text and a class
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

function createButton(text, className, label, onClick) {
  const button = createElement("button", text, className);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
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
  }, 2500);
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

// Removes the red error as soon as the user starts fixing a field
function clearErrorOnInput(inputIds) {
  for (let i = 0; i < inputIds.length; i++) {
    const id = inputIds[i];
    document.getElementById(id).addEventListener("input", function () {
      clearError(id);
    });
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

// Dashboard cards and "Go to Subjects" links also open a section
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

// ===================================================
// Dashboard
// ===================================================
function updateDashboard() {
  // Welcome message and semester
  let name = "Student";
  if (profile.name !== "") {
    name = profile.name;
  }
  document.getElementById("welcome-message").textContent = "Welcome, " + name + "! 👋";

  if (profile.semester !== "") {
    document.getElementById("semester-label").textContent = "Semester: " + profile.semester;
  } else {
    document.getElementById("semester-label").textContent = "Semester not set";
  }

  document.getElementById("current-date").textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });

  // Today's lectures
  const todayLectures = getLecturesForDay(getTodayName());
  const lectureList = document.getElementById("today-lectures");
  lectureList.innerHTML = "";
  for (let i = 0; i < todayLectures.length; i++) {
    const item = createElement("li");
    item.appendChild(createElement("span", getSubjectName(todayLectures[i].subjectId)));
    item.appendChild(createElement("span",
      formatTime(todayLectures[i].start) + " – " + formatTime(todayLectures[i].end) + " · " + todayLectures[i].location,
      "muted"));
    lectureList.appendChild(item);
  }
  if (todayLectures.length === 0) {
    lectureList.appendChild(createElement("li", "No lectures today. 🎉", "empty"));
  }

  // Upcoming exams (only future ones, closest first)
  const upcoming = getUpcomingExams();
  const examList = document.getElementById("dashboard-exams");
  examList.innerHTML = "";
  for (let i = 0; i < upcoming.length && i < 5; i++) {
    const item = createElement("li");
    item.appendChild(createElement("span", getSubjectName(upcoming[i].subjectId)));
    item.appendChild(createElement("span", formatDate(upcoming[i].date) + " · " + daysLeftText(upcoming[i].date), "muted"));
    examList.appendChild(item);
  }
  if (upcoming.length === 0) {
    examList.appendChild(createElement("li", "No upcoming exams.", "empty"));
  }

  // Pending assignments
  let pendingCount = 0;
  const assignmentList = document.getElementById("dashboard-assignments");
  assignmentList.innerHTML = "";
  const sortedAssignments = sortByDate(assignments, "deadline");
  for (let i = 0; i < sortedAssignments.length; i++) {
    if (!sortedAssignments[i].completed) {
      pendingCount++;
      if (pendingCount <= 5) {
        const item = createElement("li");
        item.appendChild(createElement("span", sortedAssignments[i].title + " (" + getSubjectName(sortedAssignments[i].subjectId) + ")"));
        item.appendChild(createElement("span", daysLeftText(sortedAssignments[i].deadline), "muted"));
        assignmentList.appendChild(item);
      }
    }
  }
  if (pendingCount === 0) {
    assignmentList.appendChild(createElement("li", "No pending assignments. Well done! ✅", "empty"));
  }

  // Numbers on the cards
  document.getElementById("count-subjects").textContent = subjects.length;
  document.getElementById("count-exams").textContent = upcoming.length;
  document.getElementById("count-assignments").textContent = pendingCount;
  document.getElementById("count-lectures").textContent = todayLectures.length;
}

// Text like "Today", "Tomorrow", "In 5 days" or "2 days ago"
function daysLeftText(dateString) {
  const days = daysUntil(dateString);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days > 1) return "In " + days + " days";
  if (days === -1) return "Yesterday";
  return (-days) + " days ago";
}

// Returns a copy of the list sorted by a date field (earliest first)
function sortByDate(list, field) {
  const copy = list.slice();
  copy.sort(function (a, b) {
    if (a[field] < b[field]) return -1;
    if (a[field] > b[field]) return 1;
    return 0;
  });
  return copy;
}

function getUpcomingExams() {
  const today = getTodayString();
  const sorted = sortByDate(exams, "date");
  const result = [];
  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].date >= today) {
      result.push(sorted[i]);
    }
  }
  return result;
}

// ----- Profile form -----
document.getElementById("profile-form").addEventListener("submit", function (event) {
  event.preventDefault();
  profile.name = document.getElementById("student-name").value.trim();
  profile.semester = document.getElementById("semester").value.trim();
  saveData();
  updateDashboard();
  showMessage("Profile saved 👍");
});

// ===================================================
// Subjects
// ===================================================
const subjectForm = document.getElementById("subject-form");
clearErrorOnInput(["subject-name", "subject-instructor"]);

subjectForm.addEventListener("submit", function (event) {
  event.preventDefault();
  saveSubject();
});

document.getElementById("subject-cancel").addEventListener("click", function () {
  stopEditingSubject();
  showMessage("Editing cancelled");
});

function saveSubject() {
  const name = document.getElementById("subject-name").value.trim();
  const instructor = document.getElementById("subject-instructor").value.trim();
  const info = document.getElementById("subject-info").value.trim();

  // ----- Validation -----
  clearError("subject-name");
  clearError("subject-instructor");
  let isValid = true;

  if (name === "") {
    showError("subject-name", "Please enter the subject name.");
    isValid = false;
  } else {
    // Prevent adding the same subject twice
    for (let i = 0; i < subjects.length; i++) {
      if (subjects[i].name.toLowerCase() === name.toLowerCase() && subjects[i].id !== editingSubjectId) {
        showError("subject-name", "You already have a subject with this name.");
        isValid = false;
      }
    }
  }

  if (instructor === "") {
    showError("subject-instructor", "Please enter the instructor name.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    focusFirstError(subjectForm);
    return;
  }

  // ----- Add or update -----
  if (editingSubjectId === null) {
    subjects.push({ id: createId(), name: name, instructor: instructor, info: info });
    showMessage('Subject "' + name + '" added 📚');
  } else {
    for (let i = 0; i < subjects.length; i++) {
      if (subjects[i].id === editingSubjectId) {
        subjects[i].name = name;
        subjects[i].instructor = instructor;
        subjects[i].info = info;
      }
    }
    showMessage("Subject updated ✏️");
  }

  saveData();
  stopEditingSubject();
  refreshAll();
}

function startEditingSubject(subject) {
  editingSubjectId = subject.id;
  document.getElementById("subject-name").value = subject.name;
  document.getElementById("subject-instructor").value = subject.instructor;
  document.getElementById("subject-info").value = subject.info;
  document.getElementById("subject-form-title").textContent = "Edit Subject";
  document.getElementById("subject-submit").textContent = "Save Changes";
  document.getElementById("subject-cancel").classList.remove("hidden");
  window.scrollTo(0, 0);
  document.getElementById("subject-name").focus();
}

function stopEditingSubject() {
  editingSubjectId = null;
  subjectForm.reset();
  clearError("subject-name");
  clearError("subject-instructor");
  document.getElementById("subject-form-title").textContent = "Add a Subject";
  document.getElementById("subject-submit").textContent = "+ Add Subject";
  document.getElementById("subject-cancel").classList.add("hidden");
}

function deleteSubject(subject) {
  // Count the items linked to this subject so the user knows what will be removed
  let linked = 0;
  for (let i = 0; i < lectures.length; i++) {
    if (lectures[i].subjectId === subject.id) linked++;
  }
  for (let i = 0; i < exams.length; i++) {
    if (exams[i].subjectId === subject.id) linked++;
  }
  for (let i = 0; i < assignments.length; i++) {
    if (assignments[i].subjectId === subject.id) linked++;
  }

  let question = 'Delete the subject "' + subject.name + '"?';
  if (linked > 0) {
    question = question + "\n\n" + linked + " lecture(s), exam(s) and assignment(s) of this subject will also be deleted.";
  }
  if (!confirm(question)) {
    return;
  }

  subjects = removeById(subjects, subject.id);
  lectures = removeItemsOfSubject(lectures, subject.id);
  exams = removeItemsOfSubject(exams, subject.id);
  assignments = removeItemsOfSubject(assignments, subject.id);

  if (editingSubjectId === subject.id) {
    stopEditingSubject();
  }
  saveData();
  refreshAll();
  showMessage("Subject deleted 🗑️");
}

function removeItemsOfSubject(list, subjectId) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    if (list[i].subjectId !== subjectId) {
      result.push(list[i]);
    }
  }
  return result;
}

function renderSubjects() {
  const list = document.getElementById("subject-list");
  list.innerHTML = "";

  if (subjects.length === 0) {
    list.appendChild(createElement("p", "No subjects yet. Add your first subject using the form above.", "empty-box"));
    return;
  }

  for (let i = 0; i < subjects.length; i++) {
    const subject = subjects[i];
    const card = createElement("article", null, "subject-card");
    card.appendChild(createElement("h3", subject.name));
    card.appendChild(createElement("p", "👤 " + subject.instructor, "instructor"));
    if (subject.info !== "") {
      card.appendChild(createElement("p", subject.info, "info"));
    }

    const actions = createElement("div", null, "card-actions");
    actions.appendChild(createButton("✏️ Edit", "btn-small btn-edit", "Edit " + subject.name, function () {
      startEditingSubject(subject);
    }));
    actions.appendChild(createButton("🗑 Delete", "btn-small btn-delete", "Delete " + subject.name, function () {
      deleteSubject(subject);
    }));
    card.appendChild(actions);
    list.appendChild(card);
  }
}

// Fills every "Subject" drop-down list with the current subjects.
// If there are no subjects, the forms are disabled and a hint is shown.
function updateSubjectSelects() {
  const selects = document.querySelectorAll(".subject-select");
  for (let i = 0; i < selects.length; i++) {
    const oldValue = selects[i].value;
    selects[i].innerHTML = "";
    for (let j = 0; j < subjects.length; j++) {
      const option = createElement("option", subjects[j].name);
      option.value = subjects[j].id;
      selects[i].appendChild(option);
    }
    selects[i].value = oldValue; // keep the user's choice if it still exists
    if (selects[i].value === "" && subjects.length > 0) {
      selects[i].selectedIndex = 0;
    }
  }

  const hints = document.querySelectorAll(".no-subjects-hint");
  const forms = [document.getElementById("lecture-form"), document.getElementById("exam-form"), document.getElementById("assignment-form")];
  for (let i = 0; i < hints.length; i++) {
    if (subjects.length === 0) {
      hints[i].classList.remove("hidden");
      forms[i].classList.add("form-disabled");
    } else {
      hints[i].classList.add("hidden");
      forms[i].classList.remove("form-disabled");
    }
  }
}

// Puts the cursor in the first field that has an error
function focusFirstError(form) {
  const firstInvalid = form.querySelector(".invalid");
  if (firstInvalid) {
    firstInvalid.focus();
  }
}

// ===================================================
// Lecture schedule
// ===================================================
const lectureForm = document.getElementById("lecture-form");
clearErrorOnInput(["lecture-start", "lecture-end", "lecture-location"]);

lectureForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addLecture();
});

function addLecture() {
  if (subjects.length === 0) {
    showMessage("Please add a subject first.", true);
    return;
  }

  const subjectId = Number(document.getElementById("lecture-subject").value);
  const day = document.getElementById("lecture-day").value;
  const start = document.getElementById("lecture-start").value;
  const end = document.getElementById("lecture-end").value;
  const location = document.getElementById("lecture-location").value.trim();

  clearError("lecture-start");
  clearError("lecture-end");
  clearError("lecture-location");
  let isValid = true;

  if (start === "") {
    showError("lecture-start", "Please choose a start time.");
    isValid = false;
  }
  if (end === "") {
    showError("lecture-end", "Please choose an end time.");
    isValid = false;
  }
  // "HH:MM" strings can be compared directly
  if (start !== "" && end !== "" && end <= start) {
    showError("lecture-end", "The end time must be after the start time.");
    isValid = false;
  }
  if (location === "") {
    showError("lecture-location", "Please enter the location.");
    isValid = false;
  }

  // Prevent two lectures at the same time on the same day
  if (isValid) {
    for (let i = 0; i < lectures.length; i++) {
      const other = lectures[i];
      if (other.day === day && start < other.end && end > other.start) {
        showError("lecture-start", "This time overlaps with " + getSubjectName(other.subjectId) +
          " (" + formatTime(other.start) + " – " + formatTime(other.end) + ") on " + day + ".");
        isValid = false;
        break;
      }
    }
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    focusFirstError(lectureForm);
    return;
  }

  lectures.push({ id: createId(), subjectId: subjectId, day: day, start: start, end: end, location: location });
  saveData();
  document.getElementById("lecture-location").value = "";
  refreshAll();
  showMessage("Lecture added to " + day + " 🗓️");
}

// Returns the lectures of one day, sorted by start time
function getLecturesForDay(day) {
  const result = [];
  for (let i = 0; i < lectures.length; i++) {
    if (lectures[i].day === day) {
      result.push(lectures[i]);
    }
  }
  return sortByDate(result, "start");
}

function deleteLecture(lecture) {
  if (!confirm("Delete the " + getSubjectName(lecture.subjectId) + " lecture on " + lecture.day + "?")) {
    return;
  }
  lectures = removeById(lectures, lecture.id);
  saveData();
  refreshAll();
  showMessage("Lecture deleted 🗑️");
}

function renderSchedule() {
  const grid = document.getElementById("week-grid");
  grid.innerHTML = "";
  const todayName = getTodayName();

  for (let i = 0; i < weekDays.length; i++) {
    const day = weekDays[i];
    const column = createElement("div", null, "day-column");
    if (day === todayName) {
      column.classList.add("today");
    }

    let title = day;
    if (day === todayName) {
      title = day + " (Today)";
    }
    column.appendChild(createElement("h3", title, "day-name"));

    const container = createElement("div", null, "day-lectures");
    const dayLectures = getLecturesForDay(day);

    for (let j = 0; j < dayLectures.length; j++) {
      const lecture = dayLectures[j];
      const block = createElement("div", null, "lecture-block");
      block.appendChild(createElement("strong", getSubjectName(lecture.subjectId)));
      block.appendChild(createElement("span", formatTime(lecture.start) + " – " + formatTime(lecture.end), "time"));
      block.appendChild(createElement("div", "📍 " + lecture.location));
      block.appendChild(createButton("🗑 Delete", "btn-small btn-delete",
        "Delete " + getSubjectName(lecture.subjectId) + " lecture on " + day, function () {
          deleteLecture(lecture);
        }));
      container.appendChild(block);
    }

    if (dayLectures.length === 0) {
      container.appendChild(createElement("p", "No lectures", "no-lectures"));
    }

    column.appendChild(container);
    grid.appendChild(column);
  }
}

// ===================================================
// Exams
// ===================================================
const examForm = document.getElementById("exam-form");
const examDateInput = document.getElementById("exam-date");
examDateInput.min = getTodayString(); // cannot pick a past date
clearErrorOnInput(["exam-date", "exam-location"]);

examForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addExam();
});

function addExam() {
  if (subjects.length === 0) {
    showMessage("Please add a subject first.", true);
    return;
  }

  const subjectId = Number(document.getElementById("exam-subject").value);
  const date = examDateInput.value;
  const location = document.getElementById("exam-location").value.trim();

  clearError("exam-date");
  clearError("exam-location");
  let isValid = true;

  if (date === "") {
    showError("exam-date", "Please choose the exam date.");
    isValid = false;
  } else if (date < getTodayString()) {
    showError("exam-date", "The exam date cannot be in the past.");
    isValid = false;
  }
  if (location === "") {
    showError("exam-location", "Please enter the exam location.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    focusFirstError(examForm);
    return;
  }

  exams.push({ id: createId(), subjectId: subjectId, date: date, location: location });
  saveData();
  examDateInput.value = "";
  document.getElementById("exam-location").value = "";
  refreshAll();
  showMessage("Exam added 📝 Good luck!");
}

function deleteExam(exam) {
  if (!confirm("Delete the " + getSubjectName(exam.subjectId) + " exam on " + formatDate(exam.date) + "?")) {
    return;
  }
  exams = removeById(exams, exam.id);
  saveData();
  refreshAll();
  showMessage("Exam deleted 🗑️");
}

function renderExams() {
  const table = document.getElementById("exam-table");
  table.innerHTML = "";
  const sorted = sortByDate(exams, "date");

  for (let i = 0; i < sorted.length; i++) {
    const exam = sorted[i];
    const days = daysUntil(exam.date);
    const row = createElement("tr");
    if (days < 0) {
      row.className = "done-row";
    }

    row.appendChild(createElement("td", getSubjectName(exam.subjectId), "title-cell"));
    row.appendChild(createElement("td", formatDate(exam.date)));

    // Colored badge: red = very soon, orange = this week, blue = later, gray = finished
    const badgeCell = createElement("td");
    let badgeClass = "badge badge-info";
    let badgeText = daysLeftText(exam.date);
    if (days < 0) {
      badgeClass = "badge";
      badgeText = "Finished";
    } else if (days <= 2) {
      badgeClass = "badge badge-danger";
    } else if (days <= 7) {
      badgeClass = "badge badge-warning";
    }
    badgeCell.appendChild(createElement("span", badgeText, badgeClass));
    row.appendChild(badgeCell);

    row.appendChild(createElement("td", exam.location));

    const actionCell = createElement("td");
    actionCell.appendChild(createButton("🗑 Delete", "btn-small btn-delete",
      "Delete " + getSubjectName(exam.subjectId) + " exam", function () {
        deleteExam(exam);
      }));
    row.appendChild(actionCell);
    table.appendChild(row);
  }

  if (sorted.length === 0) {
    const row = createElement("tr");
    const cell = createElement("td", "No exams yet. Add one using the form above.", "empty-cell");
    cell.colSpan = 5;
    row.appendChild(cell);
    table.appendChild(row);
  }
}

// ===================================================
// Assignments
// ===================================================
const assignmentForm = document.getElementById("assignment-form");
const deadlineInput = document.getElementById("assignment-deadline");
deadlineInput.min = getTodayString();
clearErrorOnInput(["assignment-title", "assignment-deadline"]);

assignmentForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addAssignment();
});

function addAssignment() {
  if (subjects.length === 0) {
    showMessage("Please add a subject first.", true);
    return;
  }

  const title = document.getElementById("assignment-title").value.trim();
  const subjectId = Number(document.getElementById("assignment-subject").value);
  const deadline = deadlineInput.value;

  clearError("assignment-title");
  clearError("assignment-deadline");
  let isValid = true;

  if (title === "") {
    showError("assignment-title", "Please enter the assignment title.");
    isValid = false;
  }
  if (deadline === "") {
    showError("assignment-deadline", "Please choose the deadline.");
    isValid = false;
  } else if (deadline < getTodayString()) {
    showError("assignment-deadline", "The deadline cannot be in the past.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    focusFirstError(assignmentForm);
    return;
  }

  assignments.push({ id: createId(), title: title, subjectId: subjectId, deadline: deadline, completed: false });
  saveData();
  document.getElementById("assignment-title").value = "";
  deadlineInput.value = "";
  refreshAll();
  showMessage('Assignment "' + title + '" added 📌');
}

function toggleAssignment(assignment) {
  for (let i = 0; i < assignments.length; i++) {
    if (assignments[i].id === assignment.id) {
      assignments[i].completed = !assignments[i].completed;
      if (assignments[i].completed) {
        showMessage("Assignment completed 🎉");
      } else {
        showMessage("Assignment moved back to pending");
      }
    }
  }
  saveData();
  refreshAll();
}

function deleteAssignment(assignment) {
  if (!confirm('Delete the assignment "' + assignment.title + '"?')) {
    return;
  }
  assignments = removeById(assignments, assignment.id);
  saveData();
  refreshAll();
  showMessage("Assignment deleted 🗑️");
}

function renderAssignments() {
  const table = document.getElementById("assignment-table");
  table.innerHTML = "";
  const sorted = sortByDate(assignments, "deadline");

  for (let i = 0; i < sorted.length; i++) {
    const assignment = sorted[i];
    const row = createElement("tr");
    if (assignment.completed) {
      row.className = "done-row";
    }

    // Checkbox to mark as completed
    const checkCell = createElement("td");
    const checkbox = createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = assignment.completed;
    checkbox.setAttribute("aria-label", "Mark " + assignment.title + " as completed");
    checkbox.addEventListener("change", function () {
      toggleAssignment(assignment);
    });
    checkCell.appendChild(checkbox);
    row.appendChild(checkCell);

    row.appendChild(createElement("td", assignment.title, "title-cell"));
    row.appendChild(createElement("td", getSubjectName(assignment.subjectId)));
    row.appendChild(createElement("td", formatDate(assignment.deadline)));

    // Status badge
    const days = daysUntil(assignment.deadline);
    let statusText = daysLeftText(assignment.deadline);
    let statusClass = "badge badge-info";
    if (assignment.completed) {
      statusText = "Completed";
      statusClass = "badge badge-success";
    } else if (days < 0) {
      statusText = "Overdue";
      statusClass = "badge badge-danger";
    } else if (days <= 2) {
      statusClass = "badge badge-warning";
    }
    const statusCell = createElement("td");
    statusCell.appendChild(createElement("span", statusText, statusClass));
    row.appendChild(statusCell);

    const actionCell = createElement("td");
    actionCell.appendChild(createButton("🗑 Delete", "btn-small btn-delete", "Delete " + assignment.title, function () {
      deleteAssignment(assignment);
    }));
    row.appendChild(actionCell);
    table.appendChild(row);
  }

  if (sorted.length === 0) {
    const row = createElement("tr");
    const cell = createElement("td", "No assignments yet. Add one using the form above.", "empty-cell");
    cell.colSpan = 6;
    row.appendChild(cell);
    table.appendChild(row);
  }
}

// ===================================================
// Grade calculator
// ===================================================
const gradeForm = document.getElementById("grade-form");
clearErrorOnInput(["obtained-marks", "maximum-marks"]);

gradeForm.addEventListener("submit", function (event) {
  event.preventDefault();
  calculateGrade();
});

gradeForm.addEventListener("reset", function () {
  clearError("obtained-marks");
  clearError("maximum-marks");
  document.getElementById("grade-result").classList.add("hidden");
});

function calculateGrade() {
  const obtainedText = document.getElementById("obtained-marks").value;
  const maximumText = document.getElementById("maximum-marks").value;
  const obtained = Number(obtainedText);
  const maximum = Number(maximumText);

  clearError("obtained-marks");
  clearError("maximum-marks");
  let isValid = true;

  if (obtainedText === "") {
    showError("obtained-marks", "Please enter your obtained marks.");
    isValid = false;
  } else if (obtained < 0) {
    showError("obtained-marks", "Marks cannot be negative.");
    isValid = false;
  }

  if (maximumText === "") {
    showError("maximum-marks", "Please enter the maximum marks.");
    isValid = false;
  } else if (maximum <= 0) {
    showError("maximum-marks", "Maximum marks must be greater than 0.");
    isValid = false;
  }

  if (isValid && obtained > maximum) {
    showError("obtained-marks", "Obtained marks cannot be more than the maximum (" + maximum + ").");
    isValid = false;
  }

  if (!isValid) {
    document.getElementById("grade-result").classList.add("hidden");
    showMessage("Please fix the highlighted fields.", true);
    focusFirstError(gradeForm);
    return;
  }

  // Percentage rounded to 2 decimal places
  const percentage = Math.round((obtained / maximum) * 10000) / 100;

  let label = "Fail ❌ — don't give up, you can do better!";
  let color = "#b91c1c";
  if (percentage >= 85) {
    label = "Excellent 🌟";
    color = "#15803d";
  } else if (percentage >= 75) {
    label = "Very Good 👏";
    color = "#15803d";
  } else if (percentage >= 65) {
    label = "Good 👍";
    color = "#2563eb";
  } else if (percentage >= 50) {
    label = "Pass ✔️";
    color = "#b45309";
  }

  document.getElementById("grade-percent").textContent = percentage + "%";
  document.getElementById("grade-percent").style.color = color;
  document.getElementById("grade-fill").style.width = percentage + "%";
  document.getElementById("grade-fill").style.background = color;
  document.getElementById("grade-label").textContent = obtained + " out of " + maximum + " · " + label;
  document.getElementById("grade-result").classList.remove("hidden");
  showMessage("Grade calculated: " + percentage + "%");
}

// ===================================================
// Start the app
// ===================================================
// Redraws every part of the page that shows saved data
function refreshAll() {
  updateSubjectSelects();
  renderSubjects();
  renderSchedule();
  renderExams();
  renderAssignments();
  updateDashboard();
}

document.getElementById("student-name").value = profile.name;
document.getElementById("semester").value = profile.semester;
refreshAll();
