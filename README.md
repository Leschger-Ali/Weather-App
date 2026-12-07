# My Weather App

English · [Deutsch](README.de.md)

I built this small weather app to learn how to use a public API in JavaScript. Enter a city name and click **Search** to see the current temperature, humidity and wind speed, along with a forecast for the next seven days.

<!-- Add your GitHub Pages demo link here. -->

![Current weather in Berlin and the seven-day forecast](screenshots/berlin.webp)

The table shows the low and high for each day. The **Rain** column gives the highest precipitation probability for that day. If a search finds no matching city, the app hides the previous forecast and shows an error message.

## How the city search works

The app makes two requests to Open-Meteo. The first looks up the city name and returns the coordinates of the first match. The second uses those coordinates to fetch the weather. You can try searching for **München**. The result appears as **Munich, Germany**, with the weather time shown in the city’s local time zone.

I used HTML, CSS and plain JavaScript. The browser sends the requests with `fetch` and updates the weather card and table when the data arrives.

[Open-Meteo geocoding documentation](https://open-meteo.com/en/docs/geocoding-api) · [Forecast documentation](https://open-meteo.com/en/docs)

## Run locally

Download or clone the repository and open `index.html` in your browser. You’ll need an internet connection to load the weather data. There are no packages to install or API keys to configure.

<details>
<summary>More screenshots</summary>

![Search for München with the result Munich, Germany](screenshots/munich.webp)

![London forecast with local weather time](screenshots/london.webp)

![Unsuccessful search with the previous forecast hidden](screenshots/city-not-found.webp)

</details>
