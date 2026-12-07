/* all UI elements */

const uiElements = {
  searchInput: document.getElementById("searchInput"),
  searchButton: document.getElementById("searchButton"),
  cityCountry: document.getElementById("cityCountry"),
  latLon: document.getElementById("latLon"),
  tempValue: document.getElementById("tempValue"),
  humidityValue: document.getElementById("humidityValue"),
  windValue: document.getElementById("windValue"),
  localTime: document.getElementById("localTime"),
  forecastTableBody: document.getElementById("forecastBody"),
  weatherSection: document.getElementById("weatherSection"),
  errorElement: document.getElementById("erroe"),
};

/* user input */
uiElements.searchButton.addEventListener("click", async () => {
  const cityName = uiElements.searchInput.value.trim();
  if (!cityName) return;

  const geographyUrl = buildGeographyUrl(cityName);

  const data = await sendGeographyRequest(geographyUrl);
  const cityInfo = getGeographyDataFromJsonResponse(data);
  uiElements.errorElement.hidden = Boolean(cityInfo);
  if (!cityInfo) {
    uiElements.weatherSection.hidden = true;
    return;
  }
  const weatherUrl = buildWeatherUrl(cityInfo.latitude, cityInfo.longitude);

  const weatherData = await sendWeatherRequest(weatherUrl);
  const weatherInfo = getWeatherDataFromJsonResponse(weatherData);
  if (!weatherInfo) return;

  renderMain(cityInfo, weatherInfo);

  /* console.log(cityInfo); */
});

/* Build the right geography url */
function buildGeographyUrl(cityName) {
  const baseUrl = "https://geocoding-api.open-meteo.com/v1/search";
  const urlParams = new URLSearchParams({
    name: cityName,
    count: "1",
  });

  return `${baseUrl}?${urlParams.toString()}`;
}

/* Build the right weather url */
function buildWeatherUrl(latitude, longitude) {
  const baseUrl = "https://api.open-meteo.com/v1/forecast";
  const urlParams = new URLSearchParams({
    latitude: latitude,
    longitude: longitude,
    current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
    daily:
      "temperature_2m_min,temperature_2m_max,precipitation_probability_max",
    timezone: "auto",
  });
  return `${baseUrl}?${urlParams.toString()}`;
}

/* send geography request */
async function sendGeographyRequest(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/* send weather request */
async function sendWeatherRequest(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/* extract data from Geography JSON response */
function getGeographyDataFromJsonResponse(jsonResponse) {
  if (jsonResponse.results && jsonResponse.results.length > 0) {
    const result = jsonResponse.results[0];
    return {
      city: result.name,
      country: result.country,
      latitude: result.latitude,
      longitude: result.longitude,
      timezone: result.timezone,
    };
  }
  return null;
}

/* extract data from Weather JSON response */
function getWeatherDataFromJsonResponse(jsonResponse) {
  if (jsonResponse?.current && jsonResponse?.daily) {
    return {
      current: {
        temperature: jsonResponse.current.temperature_2m,
        humidity: jsonResponse.current.relative_humidity_2m,
        windSpeed: jsonResponse.current.wind_speed_10m,
        time: jsonResponse.current.time,
      },
      forecast: {
        time: jsonResponse.daily.time,
        temperatureMin: jsonResponse.daily.temperature_2m_min,
        temperatureMax: jsonResponse.daily.temperature_2m_max,
        precipitationProbabilityMax:
          jsonResponse.daily.precipitation_probability_max,
      },
    };
  }
  return null;
}

/* render current weather information */

function renderCurrentWeather(cityInfo, weatherInfo) {
  const { current } = weatherInfo;

  uiElements.cityCountry.textContent = `${cityInfo.city}, ${cityInfo.country}`;
  uiElements.latLon.textContent = `${cityInfo.latitude}, ${cityInfo.longitude}`;

  uiElements.tempValue.textContent = current.temperature;
  uiElements.humidityValue.textContent = current.humidity;
  uiElements.windValue.textContent = current.windSpeed;

  const localTime = current.time.replace("T", " ");
  uiElements.localTime.textContent = `${localTime} (${cityInfo.timezone})`;
}

/* render 7-day forecast information */
function renderForecast(forecastInfo) {
  const { time, temperatureMin, temperatureMax, precipitationProbabilityMax } =
    forecastInfo;

  const forecastBody = document.getElementById("forecastBody");
  forecastBody.innerHTML = ""; // Clear existing rows

  for (let i = 0; i < time.length; i++) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${time[i]}</td>
      <td>${temperatureMin[i]}°C</td>
      <td>${temperatureMax[i]}°C</td>
      <td>${precipitationProbabilityMax[i]}%</td>
    `;
    forecastBody.appendChild(row);
  }
}

/* render main weather information */
function renderMain(cityInfo, weatherInfo) {
  renderCurrentWeather(cityInfo, weatherInfo);
  renderForecast(weatherInfo.forecast);

  uiElements.weatherSection.hidden = false;

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    uiElements.weatherSection.animate([{ opacity: 0.55 }, { opacity: 1 }], {
      duration: 350,
      easing: "ease-out",
    });
  }
}

/* urls the first one to get the lan and lon and the second one to get the weather data */

/* 

https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1

*/

/* 

https://api.open-meteo.com/v1/forecast?latitude=52.52437&longitude=13.41053&current=temperature_2m,surface_pressure&daily=temperature_2m_max,temperature_2m_min&timezone=auto

*/
