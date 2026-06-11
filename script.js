const API_KEY = "aa1d5d54c481a0659da2b695e2368955";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const recentSearches = document.getElementById("recentSearches");

const weatherSection = document.getElementById("weatherSection");
const forecastSection = document.getElementById("forecastSection");
const forecastCards = document.getElementById("forecastCards");

const cityName = document.getElementById("cityName");
const dateTime = document.getElementById("dateTime");
const weatherIcon = document.getElementById("weatherIcon");
const weatherCondition = document.getElementById("weatherCondition");
const temperature = document.getElementById("temperature");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");

const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const weatherAlert = document.getElementById("weatherAlert");

const unitToggle = document.getElementById("unitToggle");

let currentTempCelsius = 0;
let isCelsius = true;


// EVENT LISTENERS


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name.");
        return;
    }

    getWeatherByCity(city);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

locationBtn.addEventListener("click", getCurrentLocationWeather);

recentSearches.addEventListener("change", () => {
    if (recentSearches.value) {
        getWeatherByCity(recentSearches.value);
    }
});

unitToggle.addEventListener("click", toggleTemperature);

// WEATHER BY CITY


async function getWeatherByCity(city) {
    showLoader();

    try {

        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

        const forecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

        const [weatherRes, forecastRes] = await Promise.all([
            fetch(weatherURL),
            fetch(forecastURL)
        ]);

        if (!weatherRes.ok) {
            throw new Error("City not found.");
        }

        const weatherData = await weatherRes.json();
        const forecastData = await forecastRes.json();

        displayWeather(weatherData);
        displayForecast(forecastData);

        saveRecentSearch(city);

        hideLoader();

    } catch (error) {

        hideLoader();
        showError(error.message);

    }
}


// WEATHER BY GEOLOCATION


function getCurrentLocationWeather() {

    if (!navigator.geolocation) {
        showError("Geolocation is not supported.");
        return;
    }

    showLoader();

    navigator.geolocation.getCurrentPosition(

        async (position) => {

            try {

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const weatherURL =
                    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

                const forecastURL =
                    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

                const [weatherRes, forecastRes] = await Promise.all([
                    fetch(weatherURL),
                    fetch(forecastURL)
                ]);

                const weatherData = await weatherRes.json();
                const forecastData = await forecastRes.json();

                displayWeather(weatherData);
                displayForecast(forecastData);

                hideLoader();

            } catch (error) {

                hideLoader();
                showError("Unable to fetch location weather.");

            }

        },

        () => {

            hideLoader();
            showError("Location permission denied.");

        }

    );
}


// DISPLAY CURRENT WEATHER


function displayWeather(data) {

    weatherSection.classList.remove("hidden");

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;

    dateTime.textContent =
        new Date().toLocaleString();

    currentTempCelsius =
        Math.round(data.main.temp);

    temperature.textContent =
        `${currentTempCelsius}°C`;

    weatherCondition.textContent =
        capitalize(data.weather[0].description);

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    updateBackground(
        data.weather[0].main
    );

    showWeatherAlert(
        currentTempCelsius
    );

    hideError();
}


// DISPLAY FORECAST


function displayForecast(data) {

    forecastCards.innerHTML = "";
    forecastSection.classList.remove("hidden");

    const dailyForecasts = [];

    data.list.forEach(item => {

        if (item.dt_txt.includes("12:00:00")) {
            dailyForecasts.push(item);
        }

    });

    dailyForecasts.slice(0, 5).forEach(day => {

        const card = document.createElement("div");

        card.className = "forecast-card";

        const date =
            new Date(day.dt_txt).toLocaleDateString(
                "en-US",
                {
                    weekday: "short"
                }
            );

        card.innerHTML = `
            <h3>${date}</h3>

            <img
                src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png"
                alt="weather">

            <p><strong>${Math.round(day.main.temp)}°C</strong></p>

            <p>
                <i class="fas fa-droplet"></i>
                ${day.main.humidity}%
            </p>

            <p>
                <i class="fas fa-wind"></i>
                ${day.wind.speed} m/s
            </p>

            <p>
                ${capitalize(day.weather[0].description)}
            </p>
        `;

        forecastCards.appendChild(card);
    });
}


// TEMPERATURE TOGGLE


function toggleTemperature() {

    if (isCelsius) {

        const fahrenheit =
            ((currentTempCelsius * 9) / 5 + 32).toFixed(1);

        temperature.textContent =
            `${fahrenheit}°F`;

        isCelsius = false;

    } else {

        temperature.textContent =
            `${currentTempCelsius}°C`;

        isCelsius = true;
    }
}


// WEATHER ALERTS


function showWeatherAlert(temp) {

    weatherAlert.classList.remove("hidden");

    if (temp > 40) {

        weatherAlert.innerHTML = `
            <div class="alert-card alert-hot">
                🔥 Heat Alert!
                Temperature is above 40°C.
                Stay hydrated.
            </div>
        `;

    } else if (temp < 5) {

        weatherAlert.innerHTML = `
            <div class="alert-card alert-cold">
                ❄ Cold Alert!
                Temperature below 5°C.
                Wear warm clothes.
            </div>
        `;

    } else {

        weatherAlert.innerHTML = `
            <div class="alert-card alert-normal">
                ✅ Weather conditions are normal.
            </div>
        `;
    }
}


// BACKGROUND THEMES


function updateBackground(condition) {

    const body = document.getElementById("body");

    body.classList.remove(
        "sunny-bg",
        "cloudy-bg",
        "rainy-bg",
        "snow-bg",
        "storm-bg"
    );

    switch (condition.toLowerCase()) {

        case "clear":
            body.classList.add("sunny-bg");
            break;

        case "clouds":
            body.classList.add("cloudy-bg");
            break;

        case "rain":
        case "drizzle":
            body.classList.add("rainy-bg");
            break;

        case "snow":
            body.classList.add("snow-bg");
            break;

        case "thunderstorm":
            body.classList.add("storm-bg");
            break;

        default:
            body.classList.add("cloudy-bg");
    }
}


// RECENT SEARCHES

function saveRecentSearch(city) {

    let cities =
        JSON.parse(
            localStorage.getItem("recentCities")
        ) || [];

    city =
        capitalize(city);

    cities =
        cities.filter(
            c => c.toLowerCase() !== city.toLowerCase()
        );

    cities.unshift(city);

    cities = cities.slice(0, 5);

    localStorage.setItem(
        "recentCities",
        JSON.stringify(cities)
    );

    loadRecentSearches();
}

function loadRecentSearches() {

    const cities =
        JSON.parse(
            localStorage.getItem("recentCities")
        ) || [];

    if (cities.length === 0) {

        recentSearches.classList.add("hidden");
        return;
    }

    recentSearches.classList.remove("hidden");

    recentSearches.innerHTML =
        `<option value="">Recent Searches</option>`;

    cities.forEach(city => {

        const option =
            document.createElement("option");

        option.value = city;
        option.textContent = city;

        recentSearches.appendChild(option);
    });
}


// ERROR HANDLING


function showError(message) {

    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
}

function hideError() {

    errorMessage.classList.add("hidden");
}


// LOADER


function showLoader() {

    loader.classList.remove("hidden");
}

function hideLoader() {

    loader.classList.add("hidden");
}


// UTILITIES


function capitalize(text) {

    return text
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1)
        )
        .join(" ");
}


// INITIAL LOAD


window.addEventListener("DOMContentLoaded", () => {

    loadRecentSearches();

    getWeatherByCity("Delhi");

});