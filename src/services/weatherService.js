const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function getCurrentWeather(city) {
    const response = await fetch(
        `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
        throw new Error("City not found. Please try another city name.");
    }
    return response.json();
}

export async function getForecast(city) {
    const response = await fetch(
        `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
        throw new Error("Could not fetch forecast data.");
    }
    const data = await response.json();
    // Get one forecast per day (every 8th entry = 24h)
    const daily = data.list.filter((_, index) => index % 8 === 0).slice(0, 5);
    return daily;
}

export function getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}
