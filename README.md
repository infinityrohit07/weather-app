# Weather App

This is a simple weather app that shows current temperature, humidity, wind speed, and weather condition icon for a searched city or your current location.

## Setup

1. Get a WeatherAPI key from https://www.weatherapi.com/.
2. Open `script.js` and replace the placeholder:
   - `const apiKey = 'YOUR_WEATHERAPI_KEY';`
3. Open `index.html` in your browser or run a local server for geolocation support.

## Run locally

For best results, serve the app from a local server instead of opening the file directly:

- Python 3:
  ```bash
  python -m http.server 8000
  ```
- Then open `http://localhost:8000` in your browser.

## Notes

- Location detection works only when the browser and system allow location access.
- If the page still does not detect location, check your browser settings and Windows location permissions.
