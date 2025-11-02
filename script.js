let showSeconds = true;

// ===== CLOCKS =====
function updateClock(city, offset) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const localTime = new Date(utc + 3600000 * offset);

  let h = localTime.getHours();
  let m = localTime.getMinutes();
  let s = localTime.getSeconds();

  const pad = (n) => String(n).padStart(2, "0");
  const time = showSeconds ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(h)}:${pad(m)}`;

  const el = document.getElementById(`${city}-digital`);
  if (el) el.textContent = time;
}

function getCityOffset(city) {
  const month = new Date().getMonth();
  const isDST = month >= 9 || month <= 2;

  switch (city) {
    case "adelaide": return isDST ? 10.5 : 9.5;
    case "grafton": return isDST ? 11 : 10;
    case "dalby": return 10;
    case "cebu": return 8;
    default: return 0;
  }
}

function startClocks() {
  setInterval(() => {
    updateClock("adelaide", getCityOffset("adelaide"));
    updateClock("grafton", getCityOffset("grafton"));
    updateClock("dalby", getCityOffset("dalby"));
    updateClock("cebu", getCityOffset("cebu"));
  }, 1000);
}

function updateAusDate() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Australia/Sydney' };
  document.getElementById("aus-date").textContent =
    new Intl.DateTimeFormat('en-AU', options).format(now);
}

// ===== WEATHER =====
const apiKey = "f1dd786ce2582b4b8af39393ac62f98a"; // replace this!
const cities = {
  adelaide: "Adelaide,AU",
  grafton: "Grafton,AU",
  dalby: "Dalby,AU",
  cebu: "Cebu,PH"
};

async function fetchWeather(cityId, cityName) {
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`);
    const data = await res.json();

    if (data.cod !== 200) throw new Error(data.message);

    const temp = Math.round(data.main.temp);
    const desc = data.weather[0].description;
    document.getElementById(`${cityId}-weather`).textContent = `${temp}°C, ${desc}`;
  } catch (err) {
    document.getElementById(`${cityId}-weather`).textContent = "Weather unavailable";
  }
}

function updateAllWeather() {
  for (const cityId in cities) {
    fetchWeather(cityId, cities[cityId]);
  }
}

updateAllWeather();
setInterval(updateAllWeather, 600000);

// ===== TOGGLES =====
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

document.getElementById("seconds-toggle").addEventListener("click", () => {
  showSeconds = !showSeconds;
  document.getElementById("seconds-toggle").textContent = showSeconds ? "Hide Seconds" : "Show Seconds";
});

// ===== START =====
updateAusDate();
startClocks();
