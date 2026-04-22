const apiKey = "74bab49bd1789e3fb203f631a934acb8";

async function getWeather() {
    const city = document.getElementById("cityInput").value;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=no&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("city").innerText = data.name;
    document.getElementById("temp").innerText = "Temp: " + data.main.temp + "°C";
    document.getElementById("minmax").innerText =
        "Min: " + data.main.temp_min + "°C / Max: " + data.main.temp_max + "°C";
    document.getElementById("desc").innerText = data.weather[0].description;
}