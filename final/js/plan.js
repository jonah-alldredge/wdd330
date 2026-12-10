import "./layout.mjs";

const COUNTRY = "US";
const API_URL = "https://nagerholidays.com/api/v4/Holidays";
const MONTHS_AHEAD = 4;

const upcomingList = document.querySelector("#upcoming-list");
const dateForm = document.querySelector("#date-form");
const dateInput = document.querySelector("#date-input");
const dateResults = document.querySelector("#date-results");

const holidayCache = {};

// Fetching website info

async function getHolidays(year) {
  if (holidayCache[year]) {
    return holidayCache[year];
  }

  try {
    const response = await fetch(`${API_URL}/${COUNTRY}/${year}`);
    if (!response.ok) {
      throw new Error("Holiday request failed: " + response.status);
    }
    const data = await response.json();
    holidayCache[year] = data;
    return data;
  } catch (error) {
    console.error("Could not load holidays:", error);
    return null;
  }
}

// Date format

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIsoDate(iso) {
  const parts = iso.split("-");
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function formatDate(iso) {
  return parseIsoDate(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function daysAway(iso) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = parseIsoDate(iso);
  return Math.round((target - today) / 86400000);
}

function awayText(iso) {
  const days = daysAway(iso);
  if (days === 0) {
    return "Today";
  }
  if (days === 1) {
    return "Tomorrow";
  }
  if (days > 1) {
    return `In ${days} days`;
  }
  if (days === -1) {
    return "Yesterday";
  }
  return `${Math.abs(days)} days ago`;
}

// Building cards 

function makeCard(holiday) {
  const card = document.createElement("article");
  card.className = "card holiday-card";

  const title = document.createElement("h3");
  title.textContent = holiday.name;

  const date = document.createElement("p");
  date.textContent = formatDate(holiday.date);

  const away = document.createElement("p");
  away.className = "holiday-away";
  away.textContent = awayText(holiday.date);

  const scope = document.createElement("p");
  if (holiday.nationalHoliday) {
    scope.textContent = "Nationwide";
  } else {
    scope.textContent = "Only in some states";
  }

  const types = document.createElement("p");
  types.textContent = holiday.holidayTypes.join(", ");

  card.append(title, date, away, scope, types);
  return card;
}

function showCards(container, holidays) {
  container.replaceChildren();
  holidays.forEach((holiday) => {
    container.append(makeCard(holiday));
  });
}

function showMessage(container, text) {
  container.replaceChildren();
  const message = document.createElement("p");
  message.className = "card";
  message.textContent = text;
  container.append(message);
}

// Upcoming holidays

async function showUpcoming() {
  showMessage(upcomingList, "Loading holidays...");

  const today = new Date();
  const end = new Date();
  end.setMonth(end.getMonth() + MONTHS_AHEAD);

  const todayIso = toIsoDate(today);
  const endIso = toIsoDate(end);

  let allHolidays = [];
  for (let year = today.getFullYear(); year <= end.getFullYear(); year++) {
    const yearData = await getHolidays(year);
    if (yearData === null) {
      showMessage(upcomingList, "Holidays could not be loaded right now. Please try again later.");
      return;
    }
    allHolidays = allHolidays.concat(yearData);
  }

  const upcoming = allHolidays.filter((holiday) => {
    return holiday.date >= todayIso && holiday.date <= endIso;
  });

  if (upcoming.length === 0) {
    showMessage(upcomingList, "No upcoming holidays found.");
    return;
  }
  showCards(upcomingList, upcoming);
}

// Holidays on a chosen date 

async function findNextAfter(iso, year, holidays) {
  const later = holidays.filter((holiday) => holiday.date > iso);
  if (later.length > 0) {
    return later[0];
  }

  const nextYear = await getHolidays(year + 1);
  if (nextYear !== null && nextYear.length > 0) {
    return nextYear[0];
  }
  return null;
}

async function showSelectedDate(iso) {
  showMessage(dateResults, "Loading...");

  const year = Number(iso.slice(0, 4));
  const holidays = await getHolidays(year);
  if (holidays === null) {
    showMessage(dateResults, "Holidays could not be loaded right now. Please try again later.");
    return;
  }

  const matches = holidays.filter((holiday) => holiday.date === iso);
  if (matches.length > 0) {
    showCards(dateResults, matches);
    return;
  }

  showMessage(dateResults, `No holidays on ${formatDate(iso)}. Here is the next one after it:`);
  const next = await findNextAfter(iso, year, holidays);
  if (next) {
    dateResults.append(makeCard(next));
  }
}

dateForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const todayIso = toIsoDate(new Date());
  if (dateInput.value < todayIso) {
    showMessage(dateResults, "Please enter the current or a future date.");
    return;
  }

  showSelectedDate(dateInput.value);
});

showUpcoming();