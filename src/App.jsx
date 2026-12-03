import React, {useEffect} from 'react'
import { WeatherProvider, useWeather } from './contexts/WeatherContext'
import { getWeather } from './services/WeatherService.js'
import WeatherSearch from './components/WeatherSearch'
import WeatherDisplay from './components/WeatherDisplay'
import WeatherDetails from './components/WeatherDetails'
import { ThemeProvider } from './contexts/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function WeatherApp() {

    const { city, weather, setWeather, loading, setLoading, error, setError } = useWeather()
    useEffect(() => {

        setLoading(true)
        setError(null)

        getWeather(city).subscribe({
            next: (data) => {
                setWeather(data)
                setLoading(false)
            },
            error: (err) => {
                setError(err.message)
                setLoading(false)
            }
        })

    }, [city])

    return (
        <div className="app-container">

            <header>
                <h1>Weather App</h1>
                <ThemeToggle />
            </header>

            <WeatherSearch />

            {loading && <p>Loading weather...</p>}

            {error && <p>{error}</p>}

            <WeatherDisplay weather={weather} />

            <WeatherDetails weather={weather} />

        </div>
    )
}

function App() {

    return (
        <ThemeProvider>
        <WeatherProvider>
            <WeatherApp />
        </WeatherProvider>
        </ThemeProvider>
    )
}

export default App