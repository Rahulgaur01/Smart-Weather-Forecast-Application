# 🌦️ SkyCast - Smart Weather Forecast Application

## 📌 Project Overview

SkyCast is a responsive weather forecasting web application developed using HTML, Tailwind CSS, Vanilla JavaScript, and the OpenWeatherMap API.

The application allows users to search weather information by city name, fetch weather details using their current location, view a 5-day weather forecast, switch temperature units, and access recently searched cities. The user interface dynamically changes according to weather conditions, providing a modern and interactive experience.

This project was developed as part of the JavaScript Weather Forecast Application Assignment.

---

## 🎯 Objectives

* Retrieve real-time weather data from a weather API.
* Display current weather conditions in a user-friendly interface.
* Provide weather forecasts for multiple days.
* Implement location-based weather detection.
* Store recently searched cities using local storage.
* Practice API integration, DOM manipulation, and responsive web design.

---

## 🚀 Features

### Current Weather Information

* Search weather by city name
* Fetch weather using current location
* Display:

  * Temperature
  * Feels Like Temperature
  * Humidity
  * Wind Speed
  * Pressure
  * Weather Condition
  * Country Information

### Extended Forecast

* 5-Day Weather Forecast
* Daily forecast cards
* Weather icons
* Humidity information
* Wind speed information

### User Experience Features

* Temperature Unit Toggle (°C / °F)
* Dynamic Weather Backgrounds
* Weather Condition Icons
* Responsive Design
* Loading Animation
* Custom Error Messages
* Weather Alerts

### Local Storage

* Recently searched cities dropdown
* Persistent search history

---

## 🛠️ Technologies Used

| Technology         | Purpose          |
| ------------------ | ---------------- |
| HTML5              | Structure        |
| Tailwind CSS       | Styling          |
| CSS3               | Custom Styling   |
| JavaScript (ES6)   | Functionality    |
| OpenWeatherMap API | Weather Data     |
| Local Storage      | Data Persistence |
| Font Awesome       | Icons            |
| Git & GitHub       | Version Control  |

---

## 📂 Project Structure

weather-forecast-app/

├── index.html

├── style.css

├── script.js

├── README.md



---

## ⚙️ Installation and Setup

### Step 1: Clone Repository

```bash
git clone https://github.com/your-username/weather-forecast-app.git
```

### Step 2: Open Project

Open the project folder in Visual Studio Code.

### Step 3: Get API Key

1. Create an account on OpenWeatherMap.
2. Generate an API key.
3. Copy the API key.

### Step 4: Add API Key

Open script.js and replace:

```javascript
const API_KEY = "YOUR_API_KEY_HERE";
```

with:

```javascript
const API_KEY = "YOUR_ACTUAL_API_KEY";
```

### Step 5: Run Application

Open index.html in your browser.

---

## 📡 API Endpoints Used

### Current Weather

```text
https://api.openweathermap.org/data/2.5/weather
```

### 5-Day Forecast

```text
https://api.openweathermap.org/data/2.5/forecast
```

---

## 📱 Responsive Design

The application is optimized for:

* Desktop Screens
* Laptop Screens
* iPad Mini
* Tablets
* Mobile Devices
* iPhone SE

---

## 🌈 Dynamic Weather Themes

The application automatically changes the background according to weather conditions.

| Weather      | Theme        |
| ------------ | ------------ |
| Clear        | Sunny Theme  |
| Clouds       | Cloudy Theme |
| Rain         | Rainy Theme  |
| Snow         | Snow Theme   |
| Thunderstorm | Storm Theme  |

---

## 🔥 Weather Alerts

Custom weather alerts are displayed based on temperature conditions.

### Heat Alert

Displayed when temperature exceeds 40°C.

### Cold Alert

Displayed when temperature falls below 5°C.

### Normal Weather

Displayed for moderate temperatures.

---

## 💾 Local Storage Implementation

Recently searched cities are stored using browser local storage.

Benefits:

* Easy access to previous searches
* Improved user experience
* Persistent search history

---

## ❌ Error Handling

The application handles:

* Empty search input
* Invalid city names
* API request failures
* Internet connectivity issues
* Location permission denial
* Geolocation unsupported browsers

All errors are displayed through custom UI messages instead of JavaScript alerts.

---

## 📖 Learning Outcomes

This project helped in understanding:

* API Integration
* Fetch API
* Asynchronous JavaScript
* DOM Manipulation
* Event Handling
* Responsive Web Design
* Local Storage
* Error Handling
* Geolocation API
* Git and GitHub Workflow

---

## 🔄 Git Commit History

Example meaningful commits used during development:

1. Initial project setup
2. Create responsive HTML structure
3. Add Tailwind CSS integration
4. Design search section UI
5. Implement weather API integration
6. Add city search functionality
7. Implement geolocation feature
8. Create forecast cards section
9. Add recent searches using local storage
10. Implement temperature toggle
11. Add weather alerts
12. Add dynamic weather backgrounds
13. Improve responsive design
14. Add error handling and loader
15. Update documentation
16. Final project optimization

---

## 🚀 Future Enhancements

Possible future improvements:

* Air Quality Index (AQI)
* Weather Maps
* Hourly Forecast
* Voice Search
* Dark Mode Toggle
* Weather Notifications
* Multi-language Support

---

## 👨‍💻 Author

Rahul Gaur

B.Tech Computer Science Engineering

Galgotias University

JavaScript Weather Forecast Application Project

---

## 📄 License

This project was developed for educational and academic purposes only.
