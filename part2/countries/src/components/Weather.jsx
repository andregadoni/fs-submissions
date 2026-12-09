import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

// Exercise 2.20: weather report for the capital of the country being shown.
const Weather = ({ capital, countryCode, latlng }) => {
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)
    setWeather(null)

    weatherService
      .getWeather({ capital, countryCode, latlng })
      .then((result) => {
        if (!cancelled) setWeather(result)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [capital, countryCode, latlng])

  return (
    <div className="weather">
      <h3>Weather in {capital}</h3>
      {loading && <p>loading weather...</p>}
      {error && <p className="error">weather unavailable: {error}</p>}
      {weather && (
        <div>
          <p className="temperature">
            {weather.emoji ? `${weather.emoji} ` : ''}
            {weather.description} — temperature {weather.temperature} °C, wind{' '}
            {weather.windSpeed} m/s
          </p>
          {weather.iconUrl && (
            <img src={weather.iconUrl} alt={weather.description} width="75" />
          )}
          <p>
            <small>source: {weather.provider}</small>
          </p>
        </div>
      )}
    </div>
  )
}

export default Weather
