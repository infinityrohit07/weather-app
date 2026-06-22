const apiKey = 'YOUR_WEATHERAPI_KEY';

const searchInput = document.querySelector('.input-data input');
const searchButton = document.querySelector('.input-data i');
const weatherImage = document.querySelector('.image');
const tempEl = document.querySelector('.temp');
const cityNameEl = document.querySelector('.city-name');
const feelsLikeEl = document.querySelector('.feels-like');
const humidityEl = document.querySelector('.humidity');
const windSpeedEl = document.querySelector('.windSpeed');

function getWeatherUrl(city) {
    return `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`;
}

function showError(message) {
    cityNameEl.textContent = message;
    tempEl.textContent = '--';
    feelsLikeEl.textContent = '';
    humidityEl.textContent = 'N/A';
    windSpeedEl.textContent = 'N/A';
    weatherImage.src = '';
    weatherImage.alt = '';
}

function updateWeather(data) {
    tempEl.textContent = `${data.current.temp_c}°C`;
    feelsLikeEl.textContent = `Feels like ${data.current.feelslike_c}°C`;
    cityNameEl.textContent = `${data.location.name}, ${data.location.country}`;
    humidityEl.textContent = `${data.current.humidity}%`;
    windSpeedEl.textContent = `${data.current.wind_kph} km/h`;
    weatherImage.src = `https:${data.current.condition.icon}`;
    weatherImage.alt = data.current.condition.text;
}

function detectLocation() {
    if (!navigator.geolocation) {
        showError('Geolocation not supported in this browser');
        return;
    }

    cityNameEl.textContent = 'Detecting location...';

    navigator.geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude } = position.coords;
            fetchWeather(`${latitude},${longitude}`);
        },
        error => {
            console.warn('Geolocation failed', error);
            showError('Allow location or enter a city');
        }
    );
}

async function fetchWeather(city) {
    try {
        const response = await fetch(getWeatherUrl(city));
        if (!response.ok) {
            throw new Error('Location not found');
        }

        const data = await response.json();
        updateWeather(data);
    } catch (error) {
        showError('City not found. Try again.');
        console.error(error);
    }
}

function handleSearch() {
    const city = searchInput.value.trim();
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    fetchWeather(city);
}

searchButton.addEventListener('click', handleSearch);
searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});

document.addEventListener('DOMContentLoaded', detectLocation);
