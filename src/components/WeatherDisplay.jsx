import React from 'react';

function WeatherDisplay({weather}) {
    if (!weather) {
        return null;
    }
    return (
        <div className="weather-display">
            <h2>{weather.name}, {weather.sys.country}</h2>
            <h1 className="weather-temp">{Math.round(weather.main.temp)}°C</h1>
            <h4 className="text-capitalize">{weather.weather[0].description}</h4>
            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
            />
            <p>
                Feels like: {Math.round(weather.main.feels_like)}°C
            </p>
        </div>
    )
}
export default WeatherDisplay;