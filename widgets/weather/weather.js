const WEATHER_CONFIG = {
  units: "metric",
  lang: "en",
};

async function fetchWeather() {
  const { weatherApiKey, cityID } = await chrome.storage.local.get([
    "weatherApiKey",
    "cityID",
  ]);

  if (!weatherApiKey || !cityID) {
    throw new Error("Weather API key or cityID not configured.");
  }

  const params = new URLSearchParams({
    id: cityID,
    units: WEATHER_CONFIG.units,
    lang: WEATHER_CONFIG.lang,
    appid: weatherApiKey,
  });

  const url = `https://api.openweathermap.org/data/2.5/weather?${params}`;
  const response = await fetch(url);

  if (!response.ok) {
    const errorData = await response.json();
    console.error("OpenWeather error response:", errorData);
    throw new Error(`Weather API error: ${response.status}`);
  }

  return response.json();
}

function renderWeather(data) {
  const container = document.querySelector("#weather");

  if (!container) {
    console.error("Weather container not found.");
    return;
  }

  const weather = data.weather?.[0];

  const temperature = Math.round(data.main.temp);
  const rain = data.rain?.["1h"] ?? 0;

  const icon = weather?.icon;
  const description = weather?.description ?? "Unknown";

  container.innerHTML = `
    <div class="weather-header">
      <div class="weather-temperature">
        ${temperature}<span>°C</span>
      </div>
    </div>
    <div class="weather-main">
      <img
        class="weather-icon"
        src="https://openweathermap.org/img/wn/${icon}@2x.png"
        alt="${description}"
      >
          <div class="weather-description">
        ${description}
      </div>
    </div>

  `;
}

async function initWeather() {
  const container = document.querySelector("#weather");

  if (!container) {
    console.error("Weather container not found.");
    return;
  }

  container.innerHTML = `
    <div class="weather-loading">
      Loading weather...
    </div>
  `;

  try {
    const data = await fetchWeather();

    console.log("OpenWeather:", data);

    renderWeather(data);
  } catch (error) {
    console.error("Could not load weather:", error);

    container.innerHTML = `
      <div class="weather-error">
        ${
          error.message.includes("not configured")
            ? "Configure your weather API key and cityID in Options."
            : "Weather data unavailable."
        }
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", initWeather);
