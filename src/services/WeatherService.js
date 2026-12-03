import axios from 'axios'
import {Observable} from "rxjs";
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct'
const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather'


export function getWeather(city) {

    return new Observable((subscriber) => {

        axios.get(GEO_URL, {
            params: {
                q: city,
                limit: 1,
                appid: API_KEY
            }
        })
            .then((response) => {

                const location = response.data[0]

                if (!location) {
                    throw new Error('CITY NOT FOUND!')
                }

                return axios.get(WEATHER_URL, {
                    params: {
                        lat: location.lat,
                        lon: location.lon,
                        appid: API_KEY,
                        units: 'metric'
                    }
                })
            })
            .then((weatherResponse) => {
                subscriber.next(weatherResponse.data)
                subscriber.complete()
            })
            .catch((error) => {
                subscriber.error(error)
            })
    })
}