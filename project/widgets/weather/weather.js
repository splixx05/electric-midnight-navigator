const WEATHER_CONFIG = {
  city_id: 2659516,
  apiKey: "b36ee401e05ffa89a6d6750496ebdef0",
  units: "metric",
  lang: "en",
};

async function fetchWeather() {
  const params = new URLSearchParams({
    id: WEATHER_CONFIG.city_id,
    units: WEATHER_CONFIG.units,
    lang: WEATHER_CONFIG.lang,
    appid: WEATHER_CONFIG.apiKey,
  });

  const url = `https://api.openweathermap.org/data/2.5/weather?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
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
      <div class="weather-location">
        ${data.name}, ${data.sys?.country ?? ""}
      </div>
      <div class="weather-temperature">
        ${temperature}<span>°C</span>
      </div>
    </div>
    <div class="weather-main">
      <div class="weather-description">
        ${description}
      </div>
      <img
        class="weather-icon"
        src="https://openweathermap.org/img/wn/${icon}@2x.png"
        alt="${description}"
      >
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
        Weather data unavailable.
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", initWeather);
