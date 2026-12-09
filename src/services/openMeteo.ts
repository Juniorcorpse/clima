import type {
  CombinedWeatherData,
  CurrentWeather,
  CurrentWeatherUnits,
  ForecastResponse,
  GeocodingResponse,
  GeocodingResult,
  WeatherResult,
} from '../types/weather'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'

const CURRENT_FIELDS = [
  'precipitation_probability',
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'wind_speed_10m',
  'wind_direction_10m',
  'precipitation',
  'weather_code',
].join(',')

const REQUIRED_CURRENT_KEYS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'wind_speed_10m',
  'wind_direction_10m',
  'precipitation_probability',
] as const satisfies readonly (keyof CurrentWeather)[]

function isValidCityName(cityName: string): boolean {
  return cityName.trim().length > 0
}

function isValidCoordinate(value: number): boolean {
  return typeof value === 'number' && Number.isFinite(value)
}

function isValidTimezone(timezone: string): boolean {
  return typeof timezone === 'string' && timezone.trim().length > 0
}

function hasRequiredCurrent(
  current: Partial<CurrentWeather> | undefined,
): current is CurrentWeather {
  if (!current) {
    return false
  }

  return REQUIRED_CURRENT_KEYS.every((key) => typeof current[key] === 'number')
}

function hasCurrentUnits(
  units: Partial<CurrentWeatherUnits> | undefined,
): units is CurrentWeatherUnits {
  if (!units) {
    return false
  }

  const keys: (keyof CurrentWeatherUnits)[] = [
    'temperature_2m',
    'relative_humidity_2m',
    'apparent_temperature',
    'is_day',
    'wind_speed_10m',
    'wind_direction_10m',
    'precipitation_probability',
    'weather_code',
    'precipitation',
  ]

  return keys.every((key) => typeof units[key] === 'string')
}

/**
 * Busca cidade por nome → retorna dados de geocoding ou null.
 * Validação: cityName não vazio após trim (§4.2).
 */
export async function searchCity(
  cityName: string,
): Promise<GeocodingResult | null> {
  if (!isValidCityName(cityName)) {
    return null
  }

  const name = cityName.trim()
  const url = new URL(GEOCODING_URL)
  url.searchParams.set('name', name)
  url.searchParams.set('count', '1')
  url.searchParams.set('language', 'pt')
  url.searchParams.set('format', 'json')

  try {
    const response = await fetch(url)
    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as GeocodingResponse
    const result = data.results?.[0]

    if (!result) {
      return null
    }

    if (
      typeof result.name !== 'string' ||
      !isValidCoordinate(result.latitude) ||
      !isValidCoordinate(result.longitude) ||
      typeof result.country_code !== 'string' ||
      !isValidTimezone(result.timezone)
    ) {
      return null
    }

    return {
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country_code: result.country_code,
      timezone: result.timezone,
    }
  } catch {
    return null
  }
}

/**
 * Busca clima por coordenadas → retorna dados de forecast ou null.
 * Validação: latitude, longitude e timezone presentes (§4.2).
 */
export async function getWeather(
  latitude: number,
  longitude: number,
  timezone: string,
): Promise<WeatherResult | null> {
  if (
    !isValidCoordinate(latitude) ||
    !isValidCoordinate(longitude) ||
    !isValidTimezone(timezone)
  ) {
    return null
  }

  const url = new URL(FORECAST_URL)
  url.searchParams.set('latitude', String(latitude))
  url.searchParams.set('longitude', String(longitude))
  url.searchParams.set('current', CURRENT_FIELDS)
  url.searchParams.set('timezone', timezone.trim())

  try {
    const response = await fetch(url)
    if (!response.ok) {
      return null
    }

    const data = (await response.json()) as ForecastResponse

    if (!hasRequiredCurrent(data.current) || !hasCurrentUnits(data.current_units)) {
      return null
    }

    // Campos extras pedidos na query (§3.3) devem existir para a UI.
    if (
      typeof data.current.weather_code !== 'number' ||
      typeof data.current.precipitation !== 'number'
    ) {
      return null
    }

    return {
      current: data.current,
      current_units: data.current_units,
    }
  } catch {
    return null
  }
}

/**
 * Orquestra geocoding → forecast e retorna dados combinados ou null (§3.4 / §4.1).
 */
export async function searchWeather(
  cityName: string,
): Promise<CombinedWeatherData | null> {
  const city = await searchCity(cityName)
  if (!city) {
    return null
  }

  const weather = await getWeather(city.latitude, city.longitude, city.timezone)
  if (!weather) {
    return null
  }

  return {
    name: city.name,
    country_code: city.country_code,
    timezone: city.timezone,
    current: weather.current,
    current_units: weather.current_units,
  }
}
