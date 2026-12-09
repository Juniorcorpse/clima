/** Resultado de geocoding usado pelo serviço e pela UI (§3.3). */
export interface GeocodingResult {
  name: string
  latitude: number
  longitude: number
  country_code: string
  timezone: string
}

/** Resposta bruta do endpoint de geocoding. */
export interface GeocodingResponse {
  results?: GeocodingResult[]
}

/**
 * Campos de `current` do forecast (§3.3).
 * Inclui os obrigatórios mais `weather_code` e `precipitation` usados na UI/API.
 */
export interface CurrentWeather {
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  wind_speed_10m: number
  wind_direction_10m: number
  precipitation_probability: number
  weather_code: number
  precipitation: number
}

/** Unidades correspondentes em `current_units`. */
export interface CurrentWeatherUnits {
  temperature_2m: string
  relative_humidity_2m: string
  apparent_temperature: string
  is_day: string
  wind_speed_10m: string
  wind_direction_10m: string
  precipitation_probability: string
  weather_code: string
  precipitation: string
}

/** Resultado de forecast tipado para o serviço (§3.4). */
export interface WeatherResult {
  current: CurrentWeather
  current_units: CurrentWeatherUnits
}

/** Resposta bruta do endpoint de forecast. */
export interface ForecastResponse {
  current?: Partial<CurrentWeather>
  current_units?: Partial<CurrentWeatherUnits>
}

/**
 * Dados combinados (geocoding + forecast) consumidos pela UI (§2.4 / §3.4).
 */
export interface CombinedWeatherData {
  name: string
  country_code: string
  timezone: string
  current: CurrentWeather
  current_units: CurrentWeatherUnits
}
