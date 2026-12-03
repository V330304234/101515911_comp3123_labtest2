import React from 'react'

function WeatherDetails({ weather }) {

    if (!weather) {
        return null
    }

    return (
        <div className="container mt-4 weather-details">
            <h3 className="text-center mb-3">Weather Details</h3>

            <p>
                Humidity: {weather.main.humidity}%
            </p>

            <p>
                Wind Speed: {weather.wind.speed} m/s
            </p>

            <p>
                Pressure: {weather.main.pressure} hPa
            </p>

            <p>
                Visibility: {weather.visibility / 1000} km
            </p>
        </div>
    )
}

export default WeatherDetails