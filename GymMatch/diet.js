// =============================================================
// diet.js - Logic of the "Diet Plan" page (diet.html).
// Calculates daily calories and macros from the user's body data.
// =============================================================

// Activity level -> number we multiply BMR by to get daily calories.
const ACTIVITY_FACTORS = {
  sedentary: 1.2,   // little or no exercise
  light: 1.375,     // 1-3 days a week
  moderate: 1.55,   // 3-5 days a week
  active: 1.725,    // 6-7 days a week
  veryActive: 1.9   // hard training + physical job
};

// Calories added or removed depending on the goal.
const GOAL_CALORIES = {
  lose: -500,
  maintain: 0,
  gain: 300
};

const PROTEIN_GRAMS_PER_KG = 2;  // grams of protein per kg of body weight
const FAT_PERCENT = 0.25;        // 25% of the calories come from fat
const CALORIES_PER_GRAM_PROTEIN = 4;
const CALORIES_PER_GRAM_CARBS = 4;
const CALORIES_PER_GRAM_FAT = 9;

// How the daily calories are split between meals.
const MEALS = [
  { name: "Breakfast", percent: 0.25, ideas: "Eggs, oats, whole bread, milk or yogurt" },
  { name: "Lunch", percent: 0.35, ideas: "Chicken or fish, rice or pasta, salad" },
  { name: "Snack", percent: 0.10, ideas: "Fruit, nuts, yogurt" },
  { name: "Dinner", percent: 0.30, ideas: "Eggs or tuna or cheese, bread, vegetables" }
];

// ---------- Calculation functions ----------

// BMI = weight (kg) / height (m) squared.
function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// Gives the BMI category name.
function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return "Underweight";
  }
  if (bmi < 25) {
    return "Normal weight";
  }
  if (bmi < 30) {
    return "Overweight";
  }
  return "Obese";
}

// BMR = calories the body burns at complete rest.
// If body fat % is known (from InBody) we use Katch-McArdle,
// otherwise we use Mifflin-St Jeor.
function calculateBMR(weightKg, heightCm, age, gender, bodyFat) {
  if (bodyFat > 0) {
    const leanMassKg = weightKg * (1 - bodyFat / 100);
    return 370 + 21.6 * leanMassKg;
  }
  if (gender === "male") {
    return 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  }
  return 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
}

// Returns protein, fat and carbs in grams for the given calories.
function calculateMacros(calories, weightKg) {
  const protein = PROTEIN_GRAMS_PER_KG * weightKg;
  const fat = calories * FAT_PERCENT / CALORIES_PER_GRAM_FAT;
  const caloriesLeft = calories - protein * CALORIES_PER_GRAM_PROTEIN - fat * CALORIES_PER_GRAM_FAT;
  const carbs = Math.max(0, caloriesLeft / CALORIES_PER_GRAM_CARBS);

  return {
    protein: Math.round(protein),
    fat: Math.round(fat),
    carbs: Math.round(carbs)
  };
}

// Checks all inputs and returns an error message, or "" if all is fine.
function validateDietInputs(weight, height, age, bodyFat) {
  if (!(weight >= 30 && weight <= 300)) {
    return "Weight must be between 30 and 300 kg.";
  }
  if (!(height >= 100 && height <= 250)) {
    return "Height must be between 100 and 250 cm.";
  }
  if (!(age >= 13 && age <= 100)) {
    return "Age must be between 13 and 100 years.";
  }
  if (!(bodyFat === 0 || (bodyFat >= 3 && bodyFat <= 60))) {
    return "Body fat must be between 3 and 60 %, or leave it empty.";
  }
  return "";
}

// ---------- Building the HTML of the results ----------

function buildDietHtml(bmi, bmr, tdee, target, macros, usedInBody) {
  let html = "<h2>Your diet plan</h2>";

  html += "<div class='stats-grid'>";
  html += "<div class='card stat'><span class='stat-value'>" + bmi.toFixed(1) +
    "</span><span class='stat-label'>BMI - " + getBMICategory(bmi) + "</span></div>";
  html += "<div class='card stat'><span class='stat-value'>" + Math.round(bmr) +
    "</span><span class='stat-label'>BMR (kcal at rest)</span></div>";
  html += "<div class='card stat'><span class='stat-value'>" + Math.round(tdee) +
    "</span><span class='stat-label'>Calories to keep your weight</span></div>";
  html += "<div class='card stat highlight'><span class='stat-value'>" + target +
    "</span><span class='stat-label'>Your daily calories</span></div>";
  html += "</div>";

  html += "<p class='note'>BMR formula used: " +
    (usedInBody ? "Katch-McArdle (uses your InBody body fat %)" : "Mifflin-St Jeor") + ".</p>";

  html += "<h3>Daily macros</h3>";
  html += "<div class='stats-grid'>";
  html += "<div class='card stat'><span class='stat-value'>" + macros.protein +
    " g</span><span class='stat-label'>Protein</span></div>";
  html += "<div class='card stat'><span class='stat-value'>" + macros.carbs +
    " g</span><span class='stat-label'>Carbs</span></div>";
  html += "<div class='card stat'><span class='stat-value'>" + macros.fat +
    " g</span><span class='stat-label'>Fat</span></div>";
  html += "</div>";

  html += "<h3>Meals</h3>";
  html += "<table><thead><tr><th>Meal</th><th>Calories</th><th>Ideas</th></tr></thead><tbody>";
  for (let i = 0; i < MEALS.length; i++) {
    const meal = MEALS[i];
    html += "<tr><td>" + meal.name + "</td><td>" + Math.round(target * meal.percent) +
      " kcal</td><td>" + meal.ideas + "</td></tr>";
  }
  html += "</tbody></table>";

  html += "<p class='note'>These numbers are general estimates for a student project, " +
    "not medical advice. Ask a doctor or a nutritionist before a strict diet.</p>";
  return html;
}

// ---------- Events ----------

function showDietError(message) {
  const errorBox = document.getElementById("diet-error");
  errorBox.textContent = message;
  errorBox.hidden = message === "";
}

// Runs when the user presses "Calculate my plan".
function handleDietForm(event) {
  event.preventDefault();

  const gender = document.getElementById("gender").value;
  const weight = Number(document.getElementById("weight").value);
  const height = Number(document.getElementById("height").value);
  const age = Number(document.getElementById("age").value);
  const bodyFat = Number(document.getElementById("bodyfat").value); // empty -> 0
  const activity = document.getElementById("activity").value;
  const goal = document.getElementById("goal").value;

  const error = validateDietInputs(weight, height, age, bodyFat);
  if (error !== "") {
    showDietError(error);
    return;
  }
  showDietError("");

  const bmi = calculateBMI(weight, height);
  const bmr = calculateBMR(weight, height, age, gender, bodyFat);
  const tdee = bmr * ACTIVITY_FACTORS[activity];
  const target = Math.round(tdee + GOAL_CALORIES[goal]);
  const macros = calculateMacros(target, weight);

  document.getElementById("diet-results").innerHTML =
    buildDietHtml(bmi, bmr, tdee, target, macros, bodyFat > 0);
  document.getElementById("diet-results").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("diet-form").addEventListener("submit", handleDietForm);
