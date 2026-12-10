// =============================================================
// gym.js - Logic of the "Find My Gym" page (gym.html).
// Uses the variables areas, gyms and splits from data.js.
// =============================================================

// Average car speed inside Alexandria (km per hour), used to
// estimate the travel time. It is only an estimate.
const AVERAGE_SPEED_KMH = 25;

// Points used to score each gym (higher score = better gym).
const START_SCORE = 100;
const POINTS_LOST_PER_KM = 4;
const POINTS_LOST_IF_CLOSED = 40;
const POINTS_LOST_PER_MISSING_MACHINE = 10;
const POINTS_LOST_IF_OVER_BUDGET = 25;

// ---------- Helper functions ----------

// Converts degrees to radians (needed by Math.sin and Math.cos).
function toRadians(degrees) {
  return degrees * Math.PI / 180;
}

// Returns the straight-line distance in km between two points
// on Earth, using the Haversine formula.
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

// Estimates travel time in minutes from the distance
// (at least 1 minute, so a very close gym never shows "0 min").
function getTravelMinutes(distanceKm) {
  return Math.max(1, Math.round(distanceKm / AVERAGE_SPEED_KMH * 60));
}

// Turns 24-hour numbers into readable text, e.g. 18 -> "6 PM".
function formatHour(hour) {
  if (hour === 0 || hour === 24) {
    return "12 AM";
  }
  if (hour === 12) {
    return "12 PM";
  }
  if (hour < 12) {
    return hour + " AM";
  }
  return (hour - 12) + " PM";
}

// Chooses the workout split from the number of training days.
function getSplitForDays(days) {
  if (days <= 3) {
    return splits.fullBody;
  }
  if (days === 4) {
    return splits.upperLower;
  }
  return splits.pushPullLegs;
}

// Returns a list of all equipment the split needs (no repeats,
// and without "Bodyweight").
function getRequiredEquipment(split) {
  const required = [];
  for (let i = 0; i < split.days.length; i++) {
    const exercises = split.days[i].exercises;
    for (let j = 0; j < exercises.length; j++) {
      const item = exercises[j].equipment;
      if (item !== "Bodyweight" && !required.includes(item)) {
        required.push(item);
      }
    }
  }
  return required;
}

// Returns true if the gym is open at the given hour.
function isOpenAt(gym, hour) {
  return hour >= gym.openHour && hour < gym.closeHour;
}

// Returns the equipment from the required list that the gym does not have.
function getMissingEquipment(gym, requiredEquipment) {
  const missing = [];
  for (let i = 0; i < requiredEquipment.length; i++) {
    if (!gym.equipment.includes(requiredEquipment[i])) {
      missing.push(requiredEquipment[i]);
    }
  }
  return missing;
}

// Finds an area object by its name.
function findArea(areaName) {
  for (let i = 0; i < areas.length; i++) {
    if (areas[i].name === areaName) {
      return areas[i];
    }
  }
  return null;
}

// Checks one gym against what the user wants and returns
// an object with the score and the reasons.
function evaluateGym(gym, userArea, hour, budget, requiredEquipment) {
  const distance = getDistanceKm(userArea.lat, userArea.lng, gym.lat, gym.lng);
  const minutes = getTravelMinutes(distance);
  const open = isOpenAt(gym, hour);
  const missing = getMissingEquipment(gym, requiredEquipment);
  const withinBudget = gym.price <= budget;

  let score = START_SCORE;
  score = score - distance * POINTS_LOST_PER_KM;
  if (!open) {
    score = score - POINTS_LOST_IF_CLOSED;
  }
  score = score - missing.length * POINTS_LOST_PER_MISSING_MACHINE;
  if (!withinBudget) {
    score = score - POINTS_LOST_IF_OVER_BUDGET;
  }

  return {
    gym: gym,
    distance: distance,
    minutes: minutes,
    open: open,
    missing: missing,
    withinBudget: withinBudget,
    score: Math.round(score)
  };
}

// ---------- Building the HTML of the results ----------

// Builds the list of reasons shown inside a gym card.
function buildReasonsHtml(result, hour, budget) {
  let html = "<ul class='reasons'>";

  html += "<li>" + result.distance.toFixed(1) + " km away (about " +
    result.minutes + " min by car)</li>";

  if (result.open) {
    html += "<li class='good'>Open at " + formatHour(hour) + "</li>";
  } else {
    html += "<li class='bad'>Closed at " + formatHour(hour) + " (open " +
      formatHour(result.gym.openHour) + " - " + formatHour(result.gym.closeHour) + ")</li>";
  }

  if (result.missing.length === 0) {
    html += "<li class='good'>Has all the machines your plan needs</li>";
  } else {
    html += "<li class='bad'>Missing: " + result.missing.join(", ") + "</li>";
  }

  if (result.withinBudget) {
    html += "<li class='good'>" + result.gym.price + " EGP / month - within your budget</li>";
  } else {
    html += "<li class='bad'>" + result.gym.price + " EGP / month - " +
      (result.gym.price - budget) + " EGP over your budget</li>";
  }

  html += "</ul>";
  return html;
}

// Builds one gym card. isBest = true makes it the highlighted card.
function buildGymCard(result, hour, budget, isBest) {
  let html = "<div class='card gym-card" + (isBest ? " best" : "") + "'>";
  if (isBest) {
    html += "<span class='badge'>Best match for you</span>";
  }
  html += "<h3>" + result.gym.name + "</h3>";
  html += "<p class='score'>Score: " + result.score + " / 100</p>";
  html += buildReasonsHtml(result, hour, budget);
  html += "</div>";
  return html;
}

// Builds the weekly workout plan.
function buildPlanHtml(split, days) {
  let html = "<h2>Your workout plan: " + split.name + " (" + days + " days / week)</h2>";
  html += "<div class='plan-grid'>";

  for (let i = 0; i < days; i++) {
    // Repeat the split days in order: e.g. Upper, Lower, Upper, Lower.
    const day = split.days[i % split.days.length];
    html += "<div class='card'>";
    html += "<h3>Day " + (i + 1) + ": " + day.title + "</h3>";
    html += "<ul>";
    for (let j = 0; j < day.exercises.length; j++) {
      const exercise = day.exercises[j];
      html += "<li>" + exercise.name + " - " + exercise.sets + "</li>";
    }
    html += "</ul></div>";
  }

  html += "</div>";
  return html;
}

// ---------- Page setup and events ----------

// Fills the "Where do you live?" list from the areas array.
function fillAreaOptions() {
  const select = document.getElementById("area");
  for (let i = 0; i < areas.length; i++) {
    const option = document.createElement("option");
    option.value = areas[i].name;
    option.textContent = areas[i].name;
    select.appendChild(option);
  }
}

// Fills the "Preferred training time" list (6 AM to 11 PM).
function fillHourOptions() {
  const select = document.getElementById("hour");
  for (let hour = 6; hour <= 23; hour++) {
    const option = document.createElement("option");
    option.value = hour;
    option.textContent = formatHour(hour);
    select.appendChild(option);
  }
  select.value = "18";
}

// Shows an error message under the form (or hides it when empty).
function showError(message) {
  const errorBox = document.getElementById("gym-error");
  errorBox.textContent = message;
  errorBox.hidden = message === "";
}

// Runs when the user presses "Find my gym".
function handleGymForm(event) {
  event.preventDefault(); // Stop the page from reloading.

  const areaName = document.getElementById("area").value;
  const days = Number(document.getElementById("days").value);
  const hour = Number(document.getElementById("hour").value);
  const budget = Number(document.getElementById("budget").value);

  // Validate the inputs before using them.
  const userArea = findArea(areaName);
  if (userArea === null) {
    showError("Please choose the area where you live.");
    return;
  }
  if (!(days >= 2 && days <= 6)) {
    showError("Please choose between 2 and 6 training days.");
    return;
  }
  if (!(budget >= 100 && budget <= 10000)) {
    showError("Please enter a monthly budget between 100 and 10000 EGP.");
    return;
  }
  showError("");

  const split = getSplitForDays(days);
  const requiredEquipment = getRequiredEquipment(split);

  // Evaluate every gym.
  const results = [];
  for (let i = 0; i < gyms.length; i++) {
    results.push(evaluateGym(gyms[i], userArea, hour, budget, requiredEquipment));
  }

  // Sort from the highest score to the lowest.
  results.sort(function (a, b) {
    return b.score - a.score;
  });

  // Show the cards: the first one is the best match.
  let cardsHtml = "<h2>Gyms ranked for you (from " + userArea.name + ")</h2>";
  cardsHtml += "<div class='gym-grid'>";
  for (let i = 0; i < results.length; i++) {
    cardsHtml += buildGymCard(results[i], hour, budget, i === 0);
  }
  cardsHtml += "</div>";

  document.getElementById("gym-results").innerHTML = cardsHtml;
  document.getElementById("plan-results").innerHTML = buildPlanHtml(split, days);
  document.getElementById("gym-results").scrollIntoView({ behavior: "smooth" });
}

fillAreaOptions();
fillHourOptions();
document.getElementById("gym-form").addEventListener("submit", handleGymForm);
