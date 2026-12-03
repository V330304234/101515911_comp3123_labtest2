import React, {useState} from 'react'
import {useWeather} from '../contexts/WeatherContext.jsx'


function WeatherSearch() {
    const [searchCity, setSearchCity] = useState('')
    const {setCity} = useWeather()
    const handleSearch = () => {

        if (!searchCity.trim()) {
            return
        }

        setCity(searchCity.trim())
    }
    return (
        <div className="container mt-4">
            <div className="input-group">
                <input
                type="text"
                className="form-control"
                placeholder="Enter city name"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                />
                <button className="btn btn-primary" onClick={handleSearch}>
                    Search
                </button>
            </div>
        </div>
    )
}

export default WeatherSearch