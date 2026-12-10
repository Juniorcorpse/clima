import './style.css'
import sunIconUrl from './assets/sun.svg'
import moonIconUrl from './assets/moon.svg'
import { searchWeather } from './services/openMeteo'
import type { CombinedWeatherData } from './types/weather'
import { getWeatherDescription } from './utils/weatherCode'
import { formatWindDirection } from './utils/windDirection'

const appRoot = document.querySelector<HTMLElement>('.app')
const searchForm = document.querySelector<HTMLFormElement>('#search-form')
const cityInput = document.querySelector<HTMLInputElement>('#city-input')
const searchButton = document.querySelector<HTMLButtonElement>('#search-button')
const weatherCard = document.querySelector<HTMLElement>('.weather-card')
const emptyStateMessage = document.querySelector<HTMLElement>('#empty-state p')
const temperatureValue = document.querySelector<HTMLElement>('#temperature')
const locationValue = document.querySelector<HTMLElement>('#location')
const weatherDate = document.querySelector<HTMLElement>('#weather-date')
const dayPeriod = document.querySelector<HTMLElement>('#day-period')
const dayPeriodIcon = document.querySelector<HTMLImageElement>('#day-period-icon')
const weatherCondition = document.querySelector<HTMLElement>('#weather-condition')
const humidityValue = document.querySelector<HTMLElement>('#humidity')
const apparentTemperatureValue = document.querySelector<HTMLElement>(
  '#apparent-temperature',
)
const precipitationValue = document.querySelector<HTMLElement>('#precipitation')
const windValue = document.querySelector<HTMLElement>('#wind')

type WeatherState = 'empty' | 'loading' | 'result'

const setWeatherState = (state: WeatherState): void => {
  if (!appRoot) {
    return
  }

  appRoot.dataset.state = state
  weatherCard?.setAttribute('aria-busy', String(state === 'loading'))
  if (cityInput) {
    cityInput.disabled = state === 'loading'
  }
  if (searchButton) {
    searchButton.disabled = state === 'loading'
  }
}

function formatDate(timezone: string): string {
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }

  try {
    return new Intl.DateTimeFormat('pt-BR', {
      ...options,
      timeZone: timezone,
    }).format(new Date())
  } catch {
    return new Intl.DateTimeFormat('pt-BR', options).format(new Date())
  }
}

function renderWeather(data: CombinedWeatherData): void {
  const { current, current_units } = data

  if (temperatureValue) {
    temperatureValue.textContent =
      `${current.temperature_2m}${current_units.temperature_2m}`
  }
  if (locationValue) {
    locationValue.textContent = `${data.name}, ${data.country_code}`
  }
  if (weatherDate) {
    weatherDate.textContent = formatDate(data.timezone)
  }
  if (dayPeriod) {
    dayPeriod.textContent = current.is_day === 1 ? 'Dia' : 'Noite'
  }
  if (dayPeriodIcon) {
    dayPeriodIcon.hidden = false
    dayPeriodIcon.src = current.is_day === 1 ? sunIconUrl : moonIconUrl
    dayPeriodIcon.alt = current.is_day === 1 ? 'Sol' : 'Lua'
  }
  if (weatherCondition) {
    weatherCondition.textContent = getWeatherDescription(current.weather_code)
  }
  if (humidityValue) {
    humidityValue.textContent =
      `${current.relative_humidity_2m}${current_units.relative_humidity_2m}`
  }
  if (apparentTemperatureValue) {
    apparentTemperatureValue.textContent =
      `${current.apparent_temperature}${current_units.apparent_temperature}`
  }
  if (precipitationValue) {
    precipitationValue.textContent =
      `${current.precipitation_probability}${current_units.precipitation_probability}`
  }
  if (windValue) {
    windValue.textContent =
      `${current.wind_speed_10m} ${current_units.wind_speed_10m} · ${formatWindDirection(current.wind_direction_10m)}`
  }
}

searchForm?.addEventListener('submit', async (event) => {
  event.preventDefault()

  if (!cityInput) {
    return
  }

  const cityName = cityInput.value.trim()
  if (!cityName) {
    if (emptyStateMessage) {
      emptyStateMessage.textContent = 'Pesquise uma cidade para ver o clima'
    }
    setWeatherState('empty')
    return
  }

  setWeatherState('loading')

  const result = await searchWeather(cityName)
  if (result.status === 'not-found') {
    if (emptyStateMessage) {
      emptyStateMessage.textContent =
        'Não encontramos essa cidade. Confira o nome e tente novamente.'
    }
    setWeatherState('empty')
    return
  }
  if (result.status === 'error') {
    if (emptyStateMessage) {
      emptyStateMessage.textContent =
        'Não foi possível realizar a pesquisa agora. Verifique sua conexão e tente novamente.'
    }
    setWeatherState('empty')
    return
  }

  renderWeather(result.data)
  setWeatherState('result')
})
