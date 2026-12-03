import React, {useState, useEffect} from 'react'
import {useWeather} from '../contexts/WeatherContext.jsx'
import { getWeather } from '../services/WeatherService'

function WeatherSearch() {
    const [searchCity, setSearchCity] = useState('')
    const {setCity, setWeather, setLoading, setError} = useWeather()
    const handleSearch = () => {
        if (!searchCity.trim()) {
            return
        }
        setCity(searchCity.trim())
        setLoading(true)
        setError(null)
        getWeather(searchCity.trim()).subscribe({
            next: (data) => {
                setWeather(data)
                setLoading(false)
            },
            error: (err) => {
                setError(err.message)
                setLoading(false)
            }
        })
    }
    return (
        <div className="search">
            <div className="search-input">
                <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                />
                <button className="search-button" onClick={handleSearch}>
                    Search
                </button>
            </div>
        </div>
    )
}

export default WeatherSearch