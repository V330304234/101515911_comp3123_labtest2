import React, {createContext, useState,useContext} from 'react'

const WeatherContext = createContext()

export function WeatherProvider({ children }) {

    const [weather, setWeather] = useState(null)
    const [city, setCity] = useState('Toronto')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)




    return <WeatherContext.Provider value={{
        weather,setWeather,city,setCity,loading,setLoading,error,setError,
    }}>{children}</WeatherContext.Provider>
}

export function useWeather() {
    const context = useContext(WeatherContext)
    if(!context){
        throw new Error('useWeather must be used within a WeatherProvider')
    }
    return context
}
