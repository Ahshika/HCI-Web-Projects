// End-to-end and logic tests for GymMatch, run with Playwright.
const { test, expect } = require("@playwright/test");
const path = require("path");
const { pathToFileURL } = require("url");

// Builds a file:// address for a page in the project folder.
function pageUrl(fileName) {
  return pathToFileURL(path.join(__dirname, "..", fileName)).href;
}

// Fails the test if the page writes any JavaScript error.
function watchErrors(page) {
  const errors = [];
  page.on("pageerror", function (err) { errors.push(err.message); });
  page.on("console", function (msg) {
    if (msg.type() === "error") { errors.push(msg.text()); }
  });
  return errors;
}

test.describe("Home page", function () {
  test("loads and links to the other pages", async function ({ page }) {
    const errors = watchErrors(page);
    await page.goto(pageUrl("index.html"));
    await expect(page.locator("h1")).toContainText("Find the best gym");

    await page.click(".hero-buttons a:has-text('Find My Gym')");
    await expect(page).toHaveURL(/gym\.html$/);
    await page.click("nav a:has-text('Diet Plan')");
    await expect(page).toHaveURL(/diet\.html$/);
    expect(errors).toEqual([]);
  });
});

test.describe("Gym logic functions", function () {
  test("distance, time, hours, split and equipment", async function ({ page }) {
    await page.goto(pageUrl("gym.html"));
    const r = await page.evaluate(function () {
      return {
        sameSpot: getDistanceKm(31.2, 29.9, 31.2, 29.9),
        // 0.1 degree of latitude is about 11.1 km anywhere on Earth.
        oneTenthLat: getDistanceKm(31.2, 29.9, 31.3, 29.9),
        minutesFor25km: getTravelMinutes(25),
        minutesVeryClose: getTravelMinutes(0.1),
        h0: formatHour(0), h12: formatHour(12), h18: formatHour(18), h9: formatHour(9),
        split2: getSplitForDays(2).name, split3: getSplitForDays(3).name,
        split4: getSplitForDays(4).name, split5: getSplitForDays(5).name,
        split6: getSplitForDays(6).name,
        openAtOpening: isOpenAt({ openHour: 10, closeHour: 22 }, 10),
        openAtClosing: isOpenAt({ openHour: 10, closeHour: 22 }, 22),
        openBefore: isOpenAt({ openHour: 10, closeHour: 22 }, 9),
        fullBodyNeeds: getRequiredEquipment(splits.fullBody),
        missing: getMissingEquipment({ equipment: ["Bench"] }, ["Bench", "Leg Press"]),
        unknownArea: findArea("Nowhere")
      };
    });
    expect(r.sameSpot).toBe(0);
    expect(r.oneTenthLat).toBeGreaterThan(11.0);
    expect(r.oneTenthLat).toBeLessThan(11.2);
    expect(r.minutesFor25km).toBe(60);
    expect(r.minutesVeryClose).toBe(1);
    expect([r.h0, r.h12, r.h18, r.h9]).toEqual(["12 AM", "12 PM", "6 PM", "9 AM"]);
    expect([r.split2, r.split3]).toEqual(["Full Body", "Full Body"]);
    expect(r.split4).toBe("Upper / Lower");
    expect([r.split5, r.split6]).toEqual(["Push / Pull / Legs", "Push / Pull / Legs"]);
    expect([r.openAtOpening, r.openAtClosing, r.openBefore]).toEqual([true, false, false]);
    expect(r.fullBodyNeeds).toEqual(["Squat Rack", "Bench", "Lat Pulldown", "Dumbbells"]);
    expect(r.fullBodyNeeds).not.toContain("Bodyweight");
    expect(r.missing).toEqual(["Leg Press"]);
    expect(r.unknownArea).toBeNull();
  });
});

test.describe("Find My Gym page", function () {
  test("shows an error when no area is chosen", async function ({ page }) {
    await page.goto(pageUrl("gym.html"));
    await page.click("button[type=submit]");
    await expect(page.locator("#gym-error")).toBeVisible();
    await expect(page.locator("#gym-error")).toContainText("choose the area");
    await expect(page.locator(".gym-card")).toHaveCount(0);
  });

  test("shows an error for a wrong budget", async function ({ page }) {
    await page.goto(pageUrl("gym.html"));
    await page.selectOption("#area", "Smouha");
    await page.fill("#budget", "-5");
    await page.click("button[type=submit]");
    await expect(page.locator("#gym-error")).toContainText("budget");
    await expect(page.locator(".gym-card")).toHaveCount(0);
  });

  test("ranks the gyms: living in Smouha with a good budget picks the Smouha gym", async function ({ page }) {
    const errors = watchErrors(page);
    await page.goto(pageUrl("gym.html"));
    await page.selectOption("#area", "Smouha");
    await page.selectOption("#days", "3");
    await page.selectOption("#hour", "18");
    await page.fill("#budget", "800");
    await page.click("button[type=submit]");

    await expect(page.locator(".gym-card")).toHaveCount(4);
    const best = page.locator(".gym-card.best");
    await expect(best).toHaveCount(1);
    await expect(best.locator("h3")).toHaveText("Sample Gym - Smouha");
    await expect(best).toContainText("Has all the machines");
    await expect(best).toContainText("within your budget");

    // The plan: 3 days of Full Body.
    await expect(page.locator("#plan-results h2")).toContainText("Full Body (3 days / week)");
    await expect(page.locator("#plan-results .card")).toHaveCount(3);
    await expect(page.locator("#gym-error")).toBeHidden();
    expect(errors).toEqual([]);
  });

  test("scores are sorted and closed / over-budget gyms are explained", async function ({ page }) {
    await page.goto(pageUrl("gym.html"));
    await page.selectOption("#area", "Sidi Bishr");
    await page.selectOption("#days", "4");
    await page.selectOption("#hour", "9");
    await page.fill("#budget", "450");
    await page.click("button[type=submit]");

    // Scores must go from high to low.
    const scoreTexts = await page.locator(".score").allTextContents();
    const scores = scoreTexts.map(function (t) { return Number(t.match(/-?\d+/)[0]); });
    const sorted = scores.slice().sort(function (a, b) { return b - a; });
    expect(scores).toEqual(sorted);

    // Sidi Bishr gym opens at 10 AM, so at 9 AM it is closed and it lacks a squat rack.
    const sidiBishr = page.locator(".gym-card", { hasText: "Sample Gym - Sidi Bishr" });
    await expect(sidiBishr).toContainText("Closed at 9 AM");
    await expect(sidiBishr).toContainText("Missing: Squat Rack, Barbell");

    // Smouha gym costs 700, so it is 250 over a 450 budget.
    const smouha = page.locator(".gym-card", { hasText: "Sample Gym - Smouha" });
    await expect(smouha).toContainText("250 EGP over your budget");

    // 4 days -> Upper / Lower, alternating.
    const dayTitles = await page.locator("#plan-results h3").allTextContents();
    expect(dayTitles).toEqual([
      "Day 1: Upper Body", "Day 2: Lower Body", "Day 3: Upper Body", "Day 4: Lower Body"
    ]);
  });
});

test.describe("Diet logic functions", function () {
  test("BMI, BMR, macros and validation", async function ({ page }) {
    await page.goto(pageUrl("diet.html"));
    const r = await page.evaluate(function () {
      return {
        bmi: calculateBMI(80, 200),
        cat1: getBMICategory(18), cat2: getBMICategory(22),
        cat3: getBMICategory(27), cat4: getBMICategory(32),
        bmrMale: calculateBMR(80, 180, 25, "male", 0),
        bmrFemale: calculateBMR(60, 165, 30, "female", 0),
        bmrInBody: calculateBMR(80, 180, 25, "male", 20),
        macros: calculateMacros(2798, 80),
        lowCalories: calculateMacros(500, 100),
        okInputs: validateDietInputs(80, 180, 25, 0),
        badWeight: validateDietInputs(10, 180, 25, 0),
        badHeight: validateDietInputs(80, 50, 25, 0),
        badAge: validateDietInputs(80, 180, 5, 0),
        badFat: validateDietInputs(80, 180, 25, 80)
      };
    });
    expect(r.bmi).toBeCloseTo(20, 5);
    expect([r.cat1, r.cat2, r.cat3, r.cat4]).toEqual(
      ["Underweight", "Normal weight", "Overweight", "Obese"]);
    expect(r.bmrMale).toBeCloseTo(1805, 5);            // 800 + 1125 - 125 + 5
    expect(r.bmrFemale).toBeCloseTo(1320.25, 5);       // 600 + 1031.25 - 150 - 161
    expect(r.bmrInBody).toBeCloseTo(1752.4, 5);        // 370 + 21.6 * 64
    expect(r.macros).toEqual({ protein: 160, fat: 78, carbs: 365 });
    expect(r.lowCalories.carbs).toBe(0);               // never negative
    expect(r.okInputs).toBe("");
    expect(r.badWeight).toContain("Weight");
    expect(r.badHeight).toContain("Height");
    expect(r.badAge).toContain("Age");
    expect(r.badFat).toContain("Body fat");
  });
});

test.describe("Diet Plan page", function () {
  test("calculates a full plan without InBody data", async function ({ page }) {
    const errors = watchErrors(page);
    await page.goto(pageUrl("diet.html"));
    await page.selectOption("#gender", "male");
    await page.fill("#weight", "80");
    await page.fill("#height", "180");
    await page.fill("#age", "25");
    await page.selectOption("#activity", "moderate");
    await page.selectOption("#goal", "maintain");
    await page.click("button[type=submit]");

    const results = page.locator("#diet-results");
    await expect(results.locator(".stat.highlight .stat-value")).toHaveText("2798");
    await expect(results).toContainText("Mifflin-St Jeor");
    await expect(results).toContainText("160 g");
    await expect(results).toContainText("365 g");
    await expect(results).toContainText("78 g");
    await expect(results.locator("tbody tr")).toHaveCount(4);
    await expect(results).toContainText("not medical advice");
    expect(errors).toEqual([]);
  });

  test("uses Katch-McArdle when body fat is given, and the goal changes calories", async function ({ page }) {
    await page.goto(pageUrl("diet.html"));
    await page.fill("#weight", "80");
    await page.fill("#height", "180");
    await page.fill("#age", "25");
    await page.fill("#bodyfat", "20");
    await page.selectOption("#activity", "moderate");
    await page.selectOption("#goal", "lose");
    await page.click("button[type=submit]");

    // 1752.4 * 1.55 - 500 = 2216.22 -> 2216
    await expect(page.locator(".stat.highlight .stat-value")).toHaveText("2216");
    await expect(page.locator("#diet-results")).toContainText("Katch-McArdle");
  });

  test("shows an error for wrong weight and does not show results", async function ({ page }) {
    await page.goto(pageUrl("diet.html"));
    await page.fill("#weight", "10");
    await page.fill("#height", "180");
    await page.fill("#age", "25");
    await page.click("button[type=submit]");
    await expect(page.locator("#diet-error")).toContainText("Weight must be between");
    await expect(page.locator("#diet-results .stat")).toHaveCount(0);
  });

  test("shows an error when fields are empty", async function ({ page }) {
    await page.goto(pageUrl("diet.html"));
    await page.click("button[type=submit]");
    await expect(page.locator("#diet-error")).toBeVisible();
  });
});

test.describe("Phone screen", function () {
  test.use({ viewport: { width: 375, height: 812 } });

  test("form fields stay white even in Windows dark mode", async function ({ page }) {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto(pageUrl("diet.html"));
    const bg = await page.locator("#weight").evaluate(function (el) {
      return getComputedStyle(el).backgroundColor;
    });
    expect(bg).toBe("rgb(255, 255, 255)");
  });

  for (const file of ["index.html", "gym.html", "diet.html"]) {
    test(file + " has no sideways scrolling on a phone", async function ({ page }) {
      await page.goto(pageUrl(file));
      const tooWide = await page.evaluate(function () {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(tooWide).toBe(false);
    });
  }
});
