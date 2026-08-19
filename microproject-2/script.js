const API_KEY = "c629005c7dc6415bb1a105248261908";

const searchedCities = new Set();

async function getWeather(city) {

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=1`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // Update Weather Card
        document.getElementById("cityName").innerHTML =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temp").innerText =
            data.current.temp_c;

        document.getElementById("minTemp").innerText =
            data.forecast.forecastday[0].day.mintemp_c;

        document.getElementById("maxTemp").innerText =
            data.forecast.forecastday[0].day.maxtemp_c;

        document.getElementById("humidity").innerText =
            data.current.humidity;

        document.getElementById("condition").innerText =
            data.current.condition.text;

        // Update Recently Viewed Table
        addToHistory(data);

    } catch (error) {

        alert("City not found!");

    }

}

function addToHistory(data) {

    const city = data.location.name;

    if (searchedCities.has(city)) {
        return;
    }

    searchedCities.add(city);

    const table = document.getElementById("historyTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${city}</td>
        <td>${data.current.temp_c}°C</td>
        <td>${data.forecast.forecastday[0].day.maxtemp_c}°C</td>
        <td>${data.forecast.forecastday[0].day.mintemp_c}°C</td>
        <td>${data.current.humidity}%</td>
        <td>${data.current.condition.text}</td>
    `;

    table.prepend(row);
}

// Search Button
document.getElementById("searchBtn").addEventListener("click", function () {

    const city = document.getElementById("cityInput").value.trim();

    if (city !== "") {
        getWeather(city);
    }

});

// Search using Enter Key
document.getElementById("cityInput").addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        const city = this.value.trim();

        if (city !== "") {
            getWeather(city);
        }

    }

});

// Default Weather
getWeather("Hyderabad");