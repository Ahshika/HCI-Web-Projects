// ===================================================
// Habit Tracker - script.js
// Basic JavaScript only: variables, arrays, functions, if/else, loops, DOM, events
// ===================================================

const categories = [
  { name: "Health", icon: "❤️", color: "#be123c", light: "#ffe4e6" },
  { name: "Study", icon: "📚", color: "#1d4ed8", light: "#dbeafe" },
  { name: "Fitness", icon: "💪", color: "#c2410c", light: "#ffedd5" },
  { name: "Personal", icon: "🌱", color: "#15803d", light: "#dcfce7" },
  { name: "Other", icon: "⭐", color: "#6d28d9", light: "#ede9fe" }
];

// days: the days of the week the habit is scheduled (0 = Sunday ... 6 = Saturday)
const frequencies = [
  { key: "daily", label: "Every day", days: [0, 1, 2, 3, 4, 5, 6] },
  { key: "weekdays", label: "Weekdays (Sun – Thu)", days: [0, 1, 2, 3, 4] },
  { key: "weekend", label: "Weekend (Fri – Sat)", days: [5, 6] }
];

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ----- Saved habits -----
// Each habit: { id, name, category, frequency, createdOn, completions: ["2026-11-28", ...] }
let habits = loadHabits();

// ===================================================
// Saving and loading (LocalStorage)
// ===================================================
function loadHabits() {
  const saved = localStorage.getItem("habits");
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

// ===================================================
// Date helpers (dates are saved as "YYYY-MM-DD" text)
// ===================================================
function toDateString(date) {
  let month = date.getMonth() + 1;
  let day = date.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return date.getFullYear() + "-" + month + "-" + day;
}

function getTodayString() {
  return toDateString(new Date());
}

// The date "n" days before today, e.g. daysAgo(1) = yesterday
function daysAgo(n) {
  const date = new Date();
  date.setDate(date.getDate() - n);
  return toDateString(date);
}

// Day of the week (0 = Sunday) of a "YYYY-MM-DD" date
function getDayOfWeek(dateString) {
  const parts = dateString.split("-");
  return new Date(parts[0], parts[1] - 1, parts[2]).getDay();
}

// ===================================================
// Habit helpers
// ===================================================
let lastId = 0;

function createId() {
  let id = Date.now();
  if (id <= lastId) {
    id = lastId + 1;
  }
  lastId = id;
  return id;
}

function getCategory(name) {
  for (let i = 0; i < categories.length; i++) {
    if (categories[i].name === name) {
      return categories[i];
    }
  }
  return categories[categories.length - 1];
}

function getFrequency(key) {
  for (let i = 0; i < frequencies.length; i++) {
    if (frequencies[i].key === key) {
      return frequencies[i];
    }
  }
  return frequencies[0];
}

function findHabit(id) {
  for (let i = 0; i < habits.length; i++) {
    if (habits[i].id === id) {
      return habits[i];
    }
  }
  return null;
}

// Is the habit scheduled on this date?
function isScheduled(habit, dateString) {
  if (dateString < habit.createdOn) {
    return false; // the habit did not exist yet
  }
  const days = getFrequency(habit.frequency).days;
  const day = getDayOfWeek(dateString);
  for (let i = 0; i < days.length; i++) {
    if (days[i] === day) {
      return true;
    }
  }
  return false;
}

function isDone(habit, dateString) {
  return habit.completions.indexOf(dateString) !== -1;
}

// Streak = how many scheduled days in a row were completed.
// Days when the habit is not scheduled are skipped, so they do not break the streak.
// Today does not break the streak if it is not done yet (the day is not over).
function getStreak(habit) {
  let streak = 0;
  for (let n = 0; n < 366; n++) {
    const date = daysAgo(n);
    if (date < habit.createdOn) {
      break;
    }
    if (!isScheduled(habit, date)) {
      continue;
    }
    if (isDone(habit, date)) {
      streak++;
    } else if (n === 0) {
      continue; // today is not finished yet
    } else {
      break;
    }
  }
  return streak;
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

function showMessage(text, type) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.className = "toast show";
  if (type === "error") {
    toast.classList.add("error");
  } else if (type === "success") {
    toast.classList.add("success");
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}

// ===================================================
// Dashboard
// ===================================================
function renderDashboard() {
  const today = getTodayString();
  let scheduledToday = 0;
  let doneToday = 0;
  let bestStreak = 0;

  for (let i = 0; i < habits.length; i++) {
    if (isScheduled(habits[i], today)) {
      scheduledToday++;
      if (isDone(habits[i], today)) {
        doneToday++;
      }
    }
    const streak = getStreak(habits[i]);
    if (streak > bestStreak) {
      bestStreak = streak;
    }
  }

  document.getElementById("stat-total").textContent = habits.length;
  document.getElementById("stat-done").textContent = doneToday;
  document.getElementById("stat-left").textContent = scheduledToday - doneToday;
  document.getElementById("stat-streak").textContent = bestStreak;

  // Daily progress bar
  let percent = 0;
  if (scheduledToday > 0) {
    percent = Math.round((doneToday / scheduledToday) * 100);
  }
  document.getElementById("daily-fill").style.width = percent + "%";
  document.getElementById("daily-percent").textContent = percent + "%";
  document.getElementById("daily-bar").setAttribute("aria-valuenow", String(percent));

  // Motivational message
  let message = "";
  if (habits.length === 0) {
    message = "👋 Add your first habit below to start tracking.";
  } else if (scheduledToday === 0) {
    message = "😌 No habits are scheduled for today. Enjoy your rest day!";
  } else if (percent === 100) {
    message = "🏆 Perfect day! Every habit is done.";
  } else if (percent >= 50) {
    message = "💪 More than halfway there. " + (scheduledToday - doneToday) + " to go!";
  } else if (percent > 0) {
    message = "🚀 Good start! Keep going.";
  } else {
    message = "🌅 A new day! Complete your first habit.";
  }
  document.getElementById("motivation").textContent = message;

  // Celebration banner when everything is done
  const celebration = document.getElementById("celebration");
  if (scheduledToday > 0 && doneToday === scheduledToday) {
    celebration.classList.remove("hidden");
  } else {
    celebration.classList.add("hidden");
  }

  renderWeekChart();
}

// Bar chart of the last 7 days (HTML and CSS only)
function renderWeekChart() {
  const chart = document.getElementById("week-chart");
  chart.innerHTML = "";
  let totalScheduled = 0;
  let totalDone = 0;

  for (let n = 6; n >= 0; n--) {
    const date = daysAgo(n);
    let scheduled = 0;
    let done = 0;
    for (let i = 0; i < habits.length; i++) {
      if (isScheduled(habits[i], date)) {
        scheduled++;
        if (isDone(habits[i], date)) {
          done++;
        }
      }
    }

    // Today counts only for the habits already done, because the day is not over yet
    if (n === 0) {
      totalScheduled = totalScheduled + done;
    } else {
      totalScheduled = totalScheduled + scheduled;
    }
    totalDone = totalDone + done;

    let percent = 0;
    if (scheduled > 0) {
      percent = Math.round((done / scheduled) * 100);
    }

    const column = createElement("div", null, "day-column");
    if (n === 0) {
      column.classList.add("today");
    }

    let valueText = "–";
    if (scheduled > 0) {
      valueText = percent + "%";
    }
    column.appendChild(createElement("span", valueText, "day-value"));

    const track = createElement("div", null, "day-bar-track");
    const fill = createElement("div", null, "day-bar-fill");
    fill.style.height = percent + "%";
    if (percent > 0 && percent < 100) {
      fill.classList.add("partial");
    }
    track.appendChild(fill);
    column.appendChild(track);

    let label = dayNames[getDayOfWeek(date)];
    if (n === 0) {
      label = "Today";
    }
    column.appendChild(createElement("span", label, "day-name"));
    column.setAttribute("aria-label", label + ": " + done + " of " + scheduled + " habits done");
    column.setAttribute("role", "img");
    chart.appendChild(column);
  }

  let weekPercent = 0;
  if (totalScheduled > 0) {
    weekPercent = Math.round((totalDone / totalScheduled) * 100);
  }
  document.getElementById("weekly-percent").textContent = weekPercent + "%";
}

// ===================================================
// Habit cards
// ===================================================
function renderHabits() {
  const list = document.getElementById("habit-list");
  list.innerHTML = "";

  if (habits.length === 0) {
    list.appendChild(createElement("p", "You have no habits yet. Add one using the form above, or tap one of the ideas.", "empty-box"));
    return;
  }

  for (let i = 0; i < habits.length; i++) {
    list.appendChild(createHabitCard(habits[i]));
  }
}

function createHabitCard(habit) {
  const today = getTodayString();
  const category = getCategory(habit.category);
  const scheduledToday = isScheduled(habit, today);
  const doneToday = isDone(habit, today);
  const streak = getStreak(habit);

  const card = createElement("article", null, "habit-card");
  card.dataset.id = habit.id;
  card.style.setProperty("--cat-color", category.color);
  card.style.setProperty("--cat-light", category.light);
  if (doneToday) {
    card.classList.add("done");
  }
  if (!scheduledToday) {
    card.classList.add("rest-day");
  }

  // Top: icon, name, labels, streak
  const top = createElement("div", null, "habit-top");
  const icon = createElement("span", category.icon, "habit-icon");
  icon.setAttribute("aria-hidden", "true");
  top.appendChild(icon);

  const info = createElement("div", null, "habit-info");
  info.appendChild(createElement("h3", habit.name, "habit-name"));
  const meta = createElement("div", null, "habit-meta");
  meta.appendChild(createElement("span", habit.category, "label label-category"));
  meta.appendChild(createElement("span", getFrequency(habit.frequency).label, "label"));
  info.appendChild(meta);
  top.appendChild(info);

  const streakBox = createElement("div", null, "streak");
  streakBox.appendChild(createElement("span", "🔥 " + streak, "streak-number"));
  let streakText = "day streak";
  if (streak !== 1) {
    streakText = "days streak";
  }
  streakBox.appendChild(createElement("span", streakText, "streak-text"));
  top.appendChild(streakBox);
  card.appendChild(top);

  card.appendChild(createWeekDots(habit));

  // Buttons
  const actions = createElement("div", null, "habit-actions");
  const checkButton = createElement("button", null, "btn-check");
  checkButton.type = "button";
  if (!scheduledToday) {
    checkButton.textContent = "😌 Rest day: not scheduled today";
    checkButton.disabled = true;
  } else if (doneToday) {
    checkButton.textContent = "✓ Done today (tap to undo)";
    checkButton.classList.add("checked");
    checkButton.setAttribute("aria-pressed", "true");
  } else {
    checkButton.textContent = "○ Mark as done";
    checkButton.setAttribute("aria-pressed", "false");
  }
  checkButton.setAttribute("aria-label", habit.name + ": " + checkButton.textContent);
  checkButton.addEventListener("click", function () {
    toggleToday(habit.id);
  });
  actions.appendChild(checkButton);

  const deleteButton = createElement("button", "🗑", "btn-delete");
  deleteButton.type = "button";
  deleteButton.title = "Delete habit";
  deleteButton.setAttribute("aria-label", "Delete habit " + habit.name);
  deleteButton.addEventListener("click", function () {
    deleteHabit(habit.id);
  });
  actions.appendChild(deleteButton);
  card.appendChild(actions);

  return card;
}

// Seven small circles for the last 7 days
function createWeekDots(habit) {
  const list = createElement("ul", null, "week-dots");
  list.setAttribute("aria-label", "Last 7 days");

  for (let n = 6; n >= 0; n--) {
    const date = daysAgo(n);
    const item = createElement("li");
    const dot = createElement("span", "", "dot");
    let description = "";

    if (date < habit.createdOn) {
      dot.classList.add("dot-none");
      description = "not tracked yet";
    } else if (!isScheduled(habit, date)) {
      dot.classList.add("dot-rest");
      dot.textContent = "–";
      description = "rest day";
    } else if (isDone(habit, date)) {
      dot.classList.add("dot-done");
      dot.textContent = "✓";
      description = "done";
    } else if (n === 0) {
      dot.classList.add("dot-today");
      dot.textContent = "•";
      description = "not done yet";
    } else {
      dot.classList.add("dot-missed");
      dot.textContent = "✕";
      description = "missed";
    }

    let dayLabel = dayNames[getDayOfWeek(date)];
    if (n === 0) {
      dayLabel = "Today";
    }
    dot.setAttribute("aria-hidden", "true");
    item.appendChild(dot);
    item.appendChild(createElement("span", dayLabel));
    item.setAttribute("aria-label", dayLabel + ": " + description);
    list.appendChild(item);
  }
  return list;
}

// ===================================================
// Daily tracking
// ===================================================
function toggleToday(id) {
  const habit = findHabit(id);
  const today = getTodayString();
  if (habit === null || !isScheduled(habit, today)) {
    return;
  }

  let nowDone = false;
  if (isDone(habit, today)) {
    // Undo: remove today's date from the list
    const kept = [];
    for (let i = 0; i < habit.completions.length; i++) {
      if (habit.completions[i] !== today) {
        kept.push(habit.completions[i]);
      }
    }
    habit.completions = kept;
    showMessage("\"" + habit.name + "\" marked as not done.");
  } else {
    habit.completions.push(today);
    nowDone = true;
  }

  saveHabits();
  refreshAll();

  // Keep the keyboard focus on the same button after the cards are redrawn
  const card = document.querySelector('.habit-card[data-id="' + id + '"]');
  card.querySelector(".btn-check").focus();

  if (nowDone) {
    card.classList.add("pop"); // small visual "pop"
    const streak = getStreak(habit);
    let text = "✅ Great job! \"" + habit.name + "\" done.";
    if (streak >= 2) {
      text = "🔥 " + streak + " days in a row! Keep the streak going.";
    }
    if (document.getElementById("celebration").classList.contains("hidden") === false) {
      text = "🎉 All habits done for today. Amazing!";
    }
    showMessage(text, "success");
  }
}

function deleteHabit(id) {
  const habit = findHabit(id);
  if (habit === null) {
    return;
  }
  let question = 'Delete the habit "' + habit.name + '"?';
  const streak = getStreak(habit);
  if (streak > 0) {
    question = question + "\nYour " + streak + "-day streak and its history will be lost.";
  }
  if (!confirm(question)) {
    return;
  }

  const kept = [];
  for (let i = 0; i < habits.length; i++) {
    if (habits[i].id !== id) {
      kept.push(habits[i]);
    }
  }
  habits = kept;
  saveHabits();
  refreshAll();
  showMessage("Habit deleted 🗑️");
}

// ===================================================
// Add habit form
// ===================================================
const form = document.getElementById("habit-form");
const nameInput = document.getElementById("habit-name");

function createCategoryOptions() {
  const container = document.getElementById("category-options");
  for (let i = 0; i < categories.length; i++) {
    const label = createElement("label", null, "category-option");
    label.style.setProperty("--cat-color", categories[i].color);
    label.style.setProperty("--cat-light", categories[i].light);

    const radio = createElement("input");
    radio.type = "radio";
    radio.name = "category";
    radio.value = categories[i].name;
    radio.addEventListener("change", function () {
      container.classList.remove("invalid");
      document.getElementById("category-error").textContent = "";
    });

    const box = createElement("span");
    const icon = createElement("span", categories[i].icon, "option-icon");
    icon.setAttribute("aria-hidden", "true");
    box.appendChild(icon);
    box.appendChild(createElement("span", categories[i].name));

    label.appendChild(radio);
    label.appendChild(box);
    container.appendChild(label);
  }
}

function createFrequencyOptions() {
  const select = document.getElementById("habit-frequency");
  for (let i = 0; i < frequencies.length; i++) {
    const option = createElement("option", frequencies[i].label);
    option.value = frequencies[i].key;
    select.appendChild(option);
  }
}

function getSelectedCategory() {
  const radios = document.querySelectorAll('input[name="category"]');
  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return radios[i].value;
    }
  }
  return "";
}

function selectCategory(name) {
  const radios = document.querySelectorAll('input[name="category"]');
  for (let i = 0; i < radios.length; i++) {
    radios[i].checked = radios[i].value === name;
  }
  document.getElementById("category-options").classList.remove("invalid");
  document.getElementById("category-error").textContent = "";
}

// Idea chips fill in the form with one tap
const chips = document.querySelectorAll(".chip");
for (let i = 0; i < chips.length; i++) {
  chips[i].addEventListener("click", function () {
    nameInput.value = chips[i].dataset.name;
    selectCategory(chips[i].dataset.category);
    nameInput.classList.remove("invalid");
    document.getElementById("habit-name-error").textContent = "";
    nameInput.focus();
  });
}

nameInput.addEventListener("input", function () {
  nameInput.classList.remove("invalid");
  document.getElementById("habit-name-error").textContent = "";
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  addHabit();
});

function addHabit() {
  const name = nameInput.value.trim();
  const category = getSelectedCategory();
  const frequency = document.getElementById("habit-frequency").value;
  let isValid = true;

  nameInput.classList.remove("invalid");
  document.getElementById("habit-name-error").textContent = "";
  document.getElementById("category-options").classList.remove("invalid");
  document.getElementById("category-error").textContent = "";

  if (name === "") {
    nameInput.classList.add("invalid");
    document.getElementById("habit-name-error").textContent = "Please enter a habit name.";
    isValid = false;
  } else if (name.length < 3) {
    nameInput.classList.add("invalid");
    document.getElementById("habit-name-error").textContent = "The habit name must be at least 3 characters.";
    isValid = false;
  } else {
    // Prevent adding the same habit twice
    for (let i = 0; i < habits.length; i++) {
      if (habits[i].name.toLowerCase() === name.toLowerCase()) {
        nameInput.classList.add("invalid");
        document.getElementById("habit-name-error").textContent = "You already track this habit.";
        isValid = false;
      }
    }
  }

  if (category === "") {
    document.getElementById("category-options").classList.add("invalid");
    document.getElementById("category-error").textContent = "Please choose a category.";
    isValid = false;
  }

  if (!isValid) {
    showMessage("Please fix the highlighted fields.", "error");
    if (nameInput.classList.contains("invalid")) {
      nameInput.focus();
    } else {
      document.querySelector('input[name="category"]').focus();
    }
    return;
  }

  habits.push({
    id: createId(),
    name: name,
    category: category,
    frequency: frequency,
    createdOn: getTodayString(),
    completions: []
  });
  saveHabits();

  form.reset();
  refreshAll();
  showMessage("New habit added: " + name + " 🌱", "success");
}

// ===================================================
// Start the app
// ===================================================
function refreshAll() {
  renderDashboard();
  renderHabits();
}

document.getElementById("today-date").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long", month: "long", day: "numeric", year: "numeric"
});

createCategoryOptions();
createFrequencyOptions();
refreshAll();
