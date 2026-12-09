// Exercise 2.20: weather report for the capital of a country.
//
// If an OpenWeatherMap key is provided through an environment variable
// (VITE_OPENWEATHER_API_KEY or VITE_SOME_KEY), that provider is used, exactly
// as the exercise suggests. When no key is configured, the app falls back to
// the keyless Open-Meteo API so the feature works out of the box. Keys are
// never committed: they live in .env (git-ignored) or in the shell environment.

const openWeatherApiKey =
  import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_SOME_KEY || ''

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

// WMO weather interpretation codes used by Open-Meteo: [description, emoji]
const WMO_CODES = {
  0: ['Clear sky', '☀️'],
  1: ['Mainly clear', '🌤️'],
  2: ['Partly cloudy', '⛅'],
  3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'],
  48: ['Depositing rime fog', '🌫️'],
  51: ['Light drizzle', '🌦️'],
  53: ['Moderate drizzle', '🌦️'],
  55: ['Dense drizzle', '🌧️'],
  56: ['Light freezing drizzle', '🌧️'],
  57: ['Dense freezing drizzle', '🌧️'],
  61: ['Slight rain', '🌦️'],
  63: ['Moderate rain', '🌧️'],
  65: ['Heavy rain', '🌧️'],
  66: ['Light freezing rain', '🌧️'],
  67: ['Heavy freezing rain', '🌧️'],
  71: ['Slight snowfall', '🌨️'],
  73: ['Moderate snowfall', '❄️'],
  75: ['Heavy snowfall', '❄️'],
  77: ['Snow grains', '❄️'],
  80: ['Slight rain showers', '🌦️'],
  81: ['Moderate rain showers', '🌧️'],
  82: ['Violent rain showers', '🌧️'],
  85: ['Slight snow showers', '🌨️'],
  86: ['Heavy snow showers', '❄️'],
  95: ['Thunderstorm', '⛈️'],
  96: ['Thunderstorm with slight hail', '⛈️'],
  99: ['Thunderstorm with heavy hail', '⛈️'],
}

const getOpenMeteoWeather = async ({ capital, latlng }) => {
  let latitude = latlng?.[0]
  let longitude = latlng?.[1]

  try {
    const geoResponse = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(capital)}&count=1&language=en&format=json`
    )
    if (geoResponse.ok) {
      const geo = await geoResponse.json()
      const place = geo.results?.[0]
      if (place) {
        latitude = place.latitude
        longitude = place.longitude
      }
    }
  } catch {
    // fall back to the country's own coordinates below
  }

  if (latitude === undefined || longitude === undefined) {
    throw new Error(`no location found for ${capital}`)
  }

  const response = await fetch(
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=ms'
  )
  if (!response.ok) {
    throw new Error(`weather request failed with status ${response.status}`)
  }

  const data = await response.json()
  const code = data.current?.weather_code
  const [description, emoji] = WMO_CODES[code] || ['Unknown conditions', '🌡️']

  return {
    description,
    emoji,
    iconUrl: null,
    temperature: data.current?.temperature_2m,
    windSpeed: data.current?.wind_speed_10m,
    provider: 'Open-Meteo',
  }
}

const getOpenWeatherMapWeather = async ({ capital, countryCode }) => {
  const query = countryCode ? `${capital},${countryCode}` : capital
  const url =
    'https://api.openweathermap.org/data/2.5/weather' +
    `?q=${encodeURIComponent(query)}&units=metric&appid=${openWeatherApiKey}`

  const response = await fetch(url)
  if (response.status === 401) {
    throw new Error('OpenWeatherMap rejected the configured API key')
  }
  if (!response.ok) {
    throw new Error(`weather request failed with status ${response.status}`)
  }

  const data = await response.json()
  const condition = data.weather?.[0]

  return {
    description: condition?.description || 'unknown conditions',
    emoji: null,
    iconUrl: condition?.icon
      ? `https://openweathermap.org/img/wn/${condition.icon}@2x.png`
      : null,
    temperature: data.main?.temp,
    windSpeed: data.wind?.speed,
    provider: 'OpenWeatherMap',
  }
}

const getWeather = (params) =>
  openWeatherApiKey ? getOpenWeatherMapWeather(params) : getOpenMeteoWeather(params)

export default { getWeather, usesConfiguredKey: Boolean(openWeatherApiKey) }
