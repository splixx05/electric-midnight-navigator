const WEATHER_CONFIG = {
  lat: 47.0992,
  lon: 9.0631,
  apiKey: "b36ee401e05ffa89a6d6750496ebdef0",
};

async function fetchWeather() {
  const params = new URLSearchParams({
    lat: WEATHER_CONFIG.lat,
    lon: WEATHER_CONFIG.lon,
    units: "metric",
    lang: "en",
    appid: WEATHER_CONFIG.apiKey,
  });

  const url = `https://api.openweathermap.org/data/4.0/onecall/timeline/15min?${params}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`OpenWeather returned ${response.status}`);
  }

  return response.json();
}

fetchWeather()
  .then((data) => console.log("Weather timeline:", data))
  .catch(console.error);
