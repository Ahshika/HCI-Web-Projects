// ===================================================
// Life Organizer - script.js
// Simple JavaScript: arrays, functions, loops, DOM, events
// ===================================================

// ----- Data -----
// Tasks and goals are saved in LocalStorage so they stay after a page refresh.
let tasks = loadData("tasks");
let goals = loadData("goals");
let currentFilter = "all";

// ----- LocalStorage helpers -----
function loadData(key) {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    // If the saved data is broken, start with an empty list
    return [];
  }
}

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("goals", JSON.stringify(goals));
}

// ----- Unique id for every task and goal -----
// Date.now() gives the time in milliseconds. If two items are created in the
// same millisecond, we add 1 so that no two items ever share the same id.
let lastId = 0;

function createId() {
  let id = Date.now();
  if (id <= lastId) {
    id = lastId + 1;
  }
  lastId = id;
  return id;
}

// ----- Date helpers -----
// Returns today's date as "YYYY-MM-DD" (the same format as <input type="date">)
function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  let month = today.getMonth() + 1;
  let day = today.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return year + "-" + month + "-" + day;
}

// Turns "2026-11-28" into a readable date like "Nov 28, 2026"
function formatDate(dateString) {
  const parts = dateString.split("-");
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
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

// ===================================================
// Navigation (sidebar)
// ===================================================
const navButtons = document.querySelectorAll(".nav-btn");

for (let i = 0; i < navButtons.length; i++) {
  navButtons[i].addEventListener("click", function () {
    showSection(navButtons[i].dataset.section);
  });
}

function showSection(sectionId) {
  // Hide all sections and remove "active" from all buttons
  const sections = document.querySelectorAll(".section");
  for (let i = 0; i < sections.length; i++) {
    sections[i].classList.remove("active");
  }
  for (let i = 0; i < navButtons.length; i++) {
    navButtons[i].classList.remove("active");
    navButtons[i].removeAttribute("aria-current");
  }

  // Show the chosen section and highlight its button
  document.getElementById(sectionId).classList.add("active");
  const activeButton = document.querySelector('.nav-btn[data-section="' + sectionId + '"]');
  activeButton.classList.add("active");
  activeButton.setAttribute("aria-current", "page");
}

// ===================================================
// Dashboard
// ===================================================
function showWelcome() {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }
  document.getElementById("welcome-message").textContent = greeting + "! 👋";

  const today = new Date();
  document.getElementById("current-date").textContent = today.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric"
  });
}

function updateDashboard() {
  const total = tasks.length;
  let completed = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].completed) {
      completed++;
    }
  }
  const pending = total - completed;

  document.getElementById("total-tasks").textContent = total;
  document.getElementById("completed-tasks").textContent = completed;
  document.getElementById("pending-tasks").textContent = pending;

  // Progress = completed tasks / total tasks
  let percent = 0;
  if (total > 0) {
    percent = Math.round((completed / total) * 100);
  }
  document.getElementById("progress-fill").style.width = percent + "%";
  document.getElementById("progress-bar").setAttribute("aria-valuenow", percent);

  let progressText = percent + "% of your tasks are completed";
  if (total === 0) {
    progressText = "No tasks yet. Add your first task from the Tasks page.";
  } else if (percent === 100) {
    progressText = "100% completed. Great job! 🎉";
  }
  document.getElementById("progress-text").textContent = progressText;

  showTodayTasks();
}

function showTodayTasks() {
  const list = document.getElementById("today-list");
  list.innerHTML = "";
  const today = getTodayString();
  let count = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].dueDate === today) {
      const item = document.createElement("li");

      const badge = document.createElement("span");
      badge.className = "badge badge-" + tasks[i].priority.toLowerCase();
      badge.textContent = tasks[i].priority;

      const title = document.createElement("span");
      title.textContent = tasks[i].title;
      if (tasks[i].completed) {
        title.className = "done-text";
        title.textContent = tasks[i].title + " (done)";
      }

      item.appendChild(badge);
      item.appendChild(title);
      list.appendChild(item);
      count++;
    }
  }

  if (count === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "No tasks due today. Enjoy your day! ☀️";
    list.appendChild(empty);
  }
}

// ===================================================
// Tasks
// ===================================================
const taskForm = document.getElementById("task-form");
const taskDateInput = document.getElementById("task-date");

// Do not allow choosing a date in the past, and suggest today by default
taskDateInput.min = getTodayString();
taskDateInput.value = getTodayString();

taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  addTask();
});

// Remove the error message as soon as the user starts fixing the field
document.getElementById("task-title").addEventListener("input", function () {
  clearError("task-title");
});
taskDateInput.addEventListener("input", function () {
  clearError("task-date");
});

function addTask() {
  const title = document.getElementById("task-title").value.trim();
  const description = document.getElementById("task-description").value.trim();
  const category = document.getElementById("task-category").value;
  const priority = document.getElementById("task-priority").value;
  const dueDate = taskDateInput.value;

  // ----- Validation -----
  let isValid = true;
  clearError("task-title");
  clearError("task-date");

  if (title === "") {
    showError("task-title", "Please enter a task title.");
    isValid = false;
  } else if (title.length < 3) {
    showError("task-title", "The title must be at least 3 characters.");
    isValid = false;
  }

  if (dueDate === "") {
    showError("task-date", "Please choose a due date.");
    isValid = false;
  } else if (dueDate < getTodayString()) {
    showError("task-date", "The due date cannot be in the past.");
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", true);
    // Move the cursor to the first wrong field
    if (title === "" || title.length < 3) {
      document.getElementById("task-title").focus();
    } else {
      taskDateInput.focus();
    }
    return;
  }

  // ----- Create and save the task -----
  const newTask = {
    id: createId(),
    title: title,
    description: description,
    category: category,
    priority: priority,
    dueDate: dueDate,
    completed: false
  };

  tasks.push(newTask);
  saveData();

  // Reset the form (keep today's date as the default)
  taskForm.reset();
  taskDateInput.value = getTodayString();

  renderTasks();
  updateDashboard();
  showMessage('Task "' + title + '" added ✅');
}

function toggleTask(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].completed = !tasks[i].completed;
      if (tasks[i].completed) {
        showMessage("Task marked as completed 🎉");
      } else {
        showMessage("Task moved back to pending");
      }
    }
  }
  saveData();
  renderTasks();
  updateDashboard();
}

function deleteTask(id) {
  // Ask first, because deleting cannot be undone
  if (!confirm("Are you sure you want to delete this task?")) {
    return;
  }
  const remaining = [];
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      remaining.push(tasks[i]);
    }
  }
  tasks = remaining;
  saveData();
  renderTasks();
  updateDashboard();
  showMessage("Task deleted 🗑️");
}

// ----- Filtering -----
const filterButtons = document.querySelectorAll(".filter-btn");

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    currentFilter = filterButtons[i].dataset.filter;

    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
      filterButtons[j].setAttribute("aria-pressed", "false");
    }
    filterButtons[i].classList.add("active");
    filterButtons[i].setAttribute("aria-pressed", "true");

    renderTasks();
  });
}

// Returns true if the task should be shown with the current filter
function matchesFilter(task) {
  if (currentFilter === "pending") {
    return !task.completed;
  }
  if (currentFilter === "completed") {
    return task.completed;
  }
  if (currentFilter === "high") {
    return task.priority === "High";
  }
  return true; // "all"
}

// ----- Draw the task cards -----
function renderTasks() {
  const list = document.getElementById("task-list");
  list.innerHTML = "";
  let shown = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (matchesFilter(tasks[i])) {
      list.appendChild(createTaskCard(tasks[i]));
      shown++;
    }
  }

  if (shown === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    if (tasks.length === 0) {
      empty.textContent = "You have no tasks yet. Use the form above to add one.";
    } else {
      empty.textContent = "No tasks match this filter.";
    }
    list.appendChild(empty);
  }
}

function createTaskCard(task) {
  const card = document.createElement("div");
  card.className = "task-card priority-" + task.priority.toLowerCase();
  if (task.completed) {
    card.classList.add("completed");
  }

  // Left side: text information
  const info = document.createElement("div");

  const title = document.createElement("p");
  title.className = "task-title";
  title.textContent = task.title;
  info.appendChild(title);

  if (task.description !== "") {
    const description = document.createElement("p");
    description.className = "task-description";
    description.textContent = task.description;
    info.appendChild(description);
  }

  const meta = document.createElement("div");
  meta.className = "task-meta";
  meta.appendChild(createBadge(task.priority + " priority", "badge badge-" + task.priority.toLowerCase()));
  meta.appendChild(createBadge("📁 " + task.category, "badge"));
  meta.appendChild(createBadge("📅 " + formatDate(task.dueDate), "badge"));
  if (task.completed) {
    meta.appendChild(createBadge("✔ Completed", "badge badge-done"));
  }
  info.appendChild(meta);

  // Right side: buttons
  const actions = document.createElement("div");
  actions.className = "task-actions";

  const completeButton = document.createElement("button");
  completeButton.className = "btn-small btn-complete";
  if (task.completed) {
    completeButton.textContent = "↩ Undo";
  } else {
    completeButton.textContent = "✔ Complete";
  }
  completeButton.setAttribute("aria-label", completeButton.textContent + ": " + task.title);
  completeButton.addEventListener("click", function () {
    toggleTask(task.id);
  });

  const deleteButton = document.createElement("button");
  deleteButton.className = "btn-small btn-delete";
  deleteButton.textContent = "🗑 Delete";
  deleteButton.setAttribute("aria-label", "Delete: " + task.title);
  deleteButton.addEventListener("click", function () {
    deleteTask(task.id);
  });

  actions.appendChild(completeButton);
  actions.appendChild(deleteButton);

  card.appendChild(info);
  card.appendChild(actions);
  return card;
}

function createBadge(text, className) {
  const badge = document.createElement("span");
  badge.className = className;
  badge.textContent = text;
  return badge;
}

// ===================================================
// Goals
// ===================================================
const goalForm = document.getElementById("goal-form");

goalForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addGoal();
});

document.getElementById("goal-title").addEventListener("input", function () {
  clearError("goal-title");
});

function addGoal() {
  const title = document.getElementById("goal-title").value.trim();
  clearError("goal-title");

  if (title === "") {
    showError("goal-title", "Please write your goal first.");
    showMessage("Please fix the highlighted field.", true);
    document.getElementById("goal-title").focus();
    return;
  }
  if (title.length < 3) {
    showError("goal-title", "The goal must be at least 3 characters.");
    showMessage("Please fix the highlighted field.", true);
    document.getElementById("goal-title").focus();
    return;
  }

  goals.push({ id: createId(), title: title, completed: false });
  saveData();
  goalForm.reset();
  renderGoals();
  showMessage("Goal added 🎯");
}

function toggleGoal(id) {
  for (let i = 0; i < goals.length; i++) {
    if (goals[i].id === id) {
      goals[i].completed = !goals[i].completed;
      if (goals[i].completed) {
        showMessage("Goal achieved! 🏆");
      } else {
        showMessage("Goal moved back to in progress");
      }
    }
  }
  saveData();
  renderGoals();
}

function deleteGoal(id) {
  if (!confirm("Are you sure you want to delete this goal?")) {
    return;
  }
  const remaining = [];
  for (let i = 0; i < goals.length; i++) {
    if (goals[i].id !== id) {
      remaining.push(goals[i]);
    }
  }
  goals = remaining;
  saveData();
  renderGoals();
  showMessage("Goal deleted 🗑️");
}

function renderGoals() {
  const list = document.getElementById("goal-list");
  list.innerHTML = "";

  if (goals.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-message";
    empty.textContent = "You have no goals yet. What do you want to achieve?";
    list.appendChild(empty);
    return;
  }

  for (let i = 0; i < goals.length; i++) {
    const goal = goals[i];

    const card = document.createElement("div");
    card.className = "task-card goal-card";
    if (goal.completed) {
      card.classList.add("completed");
    }

    const info = document.createElement("div");
    const title = document.createElement("p");
    title.className = "task-title";
    title.textContent = goal.title;
    info.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "task-meta";
    if (goal.completed) {
      meta.appendChild(createBadge("🏆 Achieved", "badge badge-done"));
    } else {
      meta.appendChild(createBadge("⏳ In progress", "badge"));
    }
    info.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeButton = document.createElement("button");
    completeButton.className = "btn-small btn-complete";
    if (goal.completed) {
      completeButton.textContent = "↩ Undo";
    } else {
      completeButton.textContent = "✔ Complete";
    }
    completeButton.setAttribute("aria-label", completeButton.textContent + ": " + goal.title);
    completeButton.addEventListener("click", function () {
      toggleGoal(goal.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.className = "btn-small btn-delete";
    deleteButton.textContent = "🗑 Delete";
    deleteButton.setAttribute("aria-label", "Delete: " + goal.title);
    deleteButton.addEventListener("click", function () {
      deleteGoal(goal.id);
    });

    actions.appendChild(completeButton);
    actions.appendChild(deleteButton);
    card.appendChild(info);
    card.appendChild(actions);
    list.appendChild(card);
  }
}

// ===================================================
// Start the app
// ===================================================
showWelcome();
renderTasks();
renderGoals();
updateDashboard();
