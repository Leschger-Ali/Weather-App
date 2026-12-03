/* all UI elements */

uiElements = {
  searchInput: document.getElementById("searchInput"),
  searchButton: document.getElementById("searchButton"),
  cityCountry: document.getElementById("cityCountry"),
  latLon: document.getElementById("latLon"),
  tempValue: document.getElementById("tempValue"),
  humidityValue: document.getElementById("humidityValue"),
  windValue: document.getElementById("windValue"),
  localTime: document.getElementById("localTime"),
  forecastTableBody: document.getElementById("forecastBody"),
};

/* user input */
let userInput = "";

uiElements.searchInput.addEventListener("input", () => {
  userInput = uiElements.searchInput.value.trim();
});


