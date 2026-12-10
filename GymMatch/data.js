// =============================================================
// data.js - All the fixed data the website uses.
// This file is loaded BEFORE gym.js, so gym.js can use these
// variables directly.
//
// IMPORTANT: The gyms below are SAMPLE data for the project.
// Before the discussion, replace them with real gyms you checked
// yourselves (name, location, hours, price, equipment).
// =============================================================

// Areas of Alexandria with approximate coordinates (latitude, longitude).
// The user picks one of them as the place where they live.
const areas = [
  { name: "Raml Station", lat: 31.2001, lng: 29.9010 },
  { name: "Sporting", lat: 31.2170, lng: 29.9330 },
  { name: "Sidi Gaber", lat: 31.2190, lng: 29.9425 },
  { name: "Smouha", lat: 31.2080, lng: 29.9480 },
  { name: "Stanley", lat: 31.2360, lng: 29.9500 },
  { name: "Gleem", lat: 31.2440, lng: 29.9620 },
  { name: "Sidi Bishr", lat: 31.2600, lng: 29.9850 },
  { name: "Miami", lat: 31.2690, lng: 30.0030 },
  { name: "Montaza", lat: 31.2830, lng: 30.0150 },
  { name: "Agami", lat: 31.0990, lng: 29.7700 }
];

// The gyms the website compares.
// openHour / closeHour use the 24-hour clock (24 means midnight).
// price is the monthly subscription in Egyptian pounds (EGP).
const gyms = [
  {
    name: "Sample Gym - Smouha",
    area: "Smouha",
    lat: 31.2075,
    lng: 29.9465,
    openHour: 6,
    closeHour: 24,
    price: 700,
    equipment: ["Barbell", "Dumbbells", "Bench", "Squat Rack", "Cable Machine",
      "Leg Press", "Lat Pulldown", "Smith Machine", "Treadmill"]
  },
  {
    name: "Sample Gym - Stanley",
    area: "Stanley",
    lat: 31.2345,
    lng: 29.9485,
    openHour: 8,
    closeHour: 23,
    price: 500,
    equipment: ["Barbell", "Dumbbells", "Bench", "Squat Rack", "Cable Machine", "Treadmill"]
  },
  {
    name: "Sample Gym - Sidi Bishr",
    area: "Sidi Bishr",
    lat: 31.2590,
    lng: 29.9840,
    openHour: 10,
    closeHour: 22,
    price: 400,
    equipment: ["Dumbbells", "Bench", "Cable Machine", "Leg Press", "Lat Pulldown", "Treadmill"]
  },
  {
    name: "Sample Gym - Raml Station",
    area: "Raml Station",
    lat: 31.2010,
    lng: 29.9030,
    openHour: 7,
    closeHour: 24,
    price: 550,
    equipment: ["Barbell", "Dumbbells", "Bench", "Squat Rack", "Cable Machine",
      "Leg Press", "Lat Pulldown", "Treadmill"]
  }
];

// Workout splits. Each split has a list of workout days,
// and each exercise says which machine/equipment it needs.
// "Bodyweight" means no equipment is needed.
const splits = {
  fullBody: {
    name: "Full Body",
    days: [
      {
        title: "Full Body",
        exercises: [
          { name: "Barbell Squat", sets: "3 x 8", equipment: "Squat Rack" },
          { name: "Bench Press", sets: "3 x 8", equipment: "Bench" },
          { name: "Lat Pulldown", sets: "3 x 10", equipment: "Lat Pulldown" },
          { name: "Dumbbell Shoulder Press", sets: "3 x 10", equipment: "Dumbbells" },
          { name: "Plank", sets: "3 x 30 sec", equipment: "Bodyweight" }
        ]
      }
    ]
  },
  upperLower: {
    name: "Upper / Lower",
    days: [
      {
        title: "Upper Body",
        exercises: [
          { name: "Bench Press", sets: "4 x 8", equipment: "Bench" },
          { name: "Seated Cable Row", sets: "3 x 10", equipment: "Cable Machine" },
          { name: "Lat Pulldown", sets: "3 x 10", equipment: "Lat Pulldown" },
          { name: "Dumbbell Shoulder Press", sets: "3 x 10", equipment: "Dumbbells" },
          { name: "Dumbbell Biceps Curl", sets: "3 x 12", equipment: "Dumbbells" }
        ]
      },
      {
        title: "Lower Body",
        exercises: [
          { name: "Barbell Squat", sets: "4 x 8", equipment: "Squat Rack" },
          { name: "Leg Press", sets: "3 x 12", equipment: "Leg Press" },
          { name: "Romanian Deadlift", sets: "3 x 10", equipment: "Barbell" },
          { name: "Calf Raise", sets: "3 x 15", equipment: "Bodyweight" },
          { name: "Plank", sets: "3 x 30 sec", equipment: "Bodyweight" }
        ]
      }
    ]
  },
  pushPullLegs: {
    name: "Push / Pull / Legs",
    days: [
      {
        title: "Push (Chest, Shoulders, Triceps)",
        exercises: [
          { name: "Bench Press", sets: "4 x 8", equipment: "Bench" },
          { name: "Incline Dumbbell Press", sets: "3 x 10", equipment: "Dumbbells" },
          { name: "Dumbbell Lateral Raise", sets: "3 x 12", equipment: "Dumbbells" },
          { name: "Triceps Pushdown", sets: "3 x 12", equipment: "Cable Machine" }
        ]
      },
      {
        title: "Pull (Back, Biceps)",
        exercises: [
          { name: "Lat Pulldown", sets: "4 x 10", equipment: "Lat Pulldown" },
          { name: "Barbell Row", sets: "3 x 8", equipment: "Barbell" },
          { name: "Seated Cable Row", sets: "3 x 10", equipment: "Cable Machine" },
          { name: "Dumbbell Biceps Curl", sets: "3 x 12", equipment: "Dumbbells" }
        ]
      },
      {
        title: "Legs",
        exercises: [
          { name: "Barbell Squat", sets: "4 x 8", equipment: "Squat Rack" },
          { name: "Leg Press", sets: "3 x 12", equipment: "Leg Press" },
          { name: "Romanian Deadlift", sets: "3 x 10", equipment: "Barbell" },
          { name: "Calf Raise", sets: "3 x 15", equipment: "Bodyweight" }
        ]
      }
    ]
  }
};
