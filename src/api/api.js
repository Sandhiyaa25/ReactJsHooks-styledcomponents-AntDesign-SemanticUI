import axios from "axios";

const BASE_URL = "https://jsonplaceholder.typicode.com";

const HEALTH_STATUSES = ["Stable", "Observation", "Critical"];
const ADMISSION_STATUSES = ["Admitted", "Outpatient", "Discharged"];
const HOSPITALS = [
  "City General Hospital",
  "St. Mary Medical Center",
  "Riverside Health",
  "Metro Care Hospital",
  "Sunrise Clinic",
];

export const enrichPatient = (user) => ({
  ...user,
  hospital: HOSPITALS[user.id % HOSPITALS.length],
  healthStatus: HEALTH_STATUSES[user.id % HEALTH_STATUSES.length],
  admissionStatus: ADMISSION_STATUSES[user.id % ADMISSION_STATUSES.length],
  // FIXED: alerts are now ONLY generated when healthStatus === "Critical"
  // Previously "user.id % 3 === 0" triggered alerts on random patients regardless of health status
  alerts:
    HEALTH_STATUSES[user.id % HEALTH_STATUSES.length] === "Critical"
      ? [{ id: user.id * 10, message: `${user.name} requires immediate attention — Critical condition`, resolved: false }]
      : [],
  appointments: [
    {
      id: user.id * 100,
      date: `2025-06-${String((user.id % 28) + 1).padStart(2, "0")}`,
      time: `${8 + (user.id % 8)}:00`,
      doctor: `Dr. ${user.username}`,
      type: user.id % 2 === 0 ? "Checkup" : "Follow-up",
    },
  ],
});

export const fetchPatients = async () => {
  console.log("[API] Fetching patients from JSONPlaceholder...");
  const response = await axios.get(`${BASE_URL}/users`, {
    params: { _t: Date.now() },
    headers: { "Cache-Control": "no-cache" },
  });
  const enriched = response.data.map(enrichPatient);
  console.log("[API] Patients fetched and enriched:", enriched.length);
  return enriched;
};