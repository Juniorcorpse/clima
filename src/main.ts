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
const githubAvatar =
  document.querySelector<HTMLImageElement>('#github-avatar')
const githubProfile =
  document.querySelector<HTMLAnchorElement>('#github-profile')
const githubName =
  document.querySelector<HTMLElement>('#github-name')
const githubProject =
  document.querySelector<HTMLAnchorElement>('#github-project')

type WeatherState = 'empty' | 'loading' | 'result'

type GitHubUser = {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
}

type GitHubRepository = {
  name: string
  full_name: string
  html_url: string
}

async function loadGitHubHeader(): Promise<void> {
  try {
    const [userResponse, repositoriesResponse] = await Promise.all([
      fetch('https://api.github.com/users/Juniorcorpse'),
      fetch(
        'https://api.github.com/search/repositories?q=clima+user%3AJuniorcorpse',
      ),
    ])

    if (userResponse.ok) {
      const user = (await userResponse.json()) as GitHubUser

      if (githubAvatar) {
        githubAvatar.src = user.avatar_url
        githubAvatar.alt = `Foto de ${user.name ?? user.login}`
        githubAvatar.hidden = false
      }
      if (githubName) {
        githubName.textContent = user.name ?? user.login
      }
      if (githubProfile) {
        githubProfile.href = user.html_url
      }
    }

    if (repositoriesResponse.ok) {
      const repositories = (await repositoriesResponse.json()) as {
        items: GitHubRepository[]
      }
      const project = repositories.items.find(
        (repository) =>
          repository.full_name.toLowerCase() === 'juniorcorpse/clima',
      ) ?? repositories.items[0]

      if (project && githubProject) {
        githubProject.href = project.html_url
        githubProject.textContent = `Projeto ${project.name}`
      }
    }
  } catch {
    // Links e texto padrão do header permanecem disponíveis em caso de falha.
  }
}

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
    setWeatherState('empty')
    return
  }

  setWeatherState('loading')

  const weather = await searchWeather(cityName)
  if (!weather) {
    setWeatherState('empty')
    return
  }

  renderWeather(weather)
  setWeatherState('result')
})

void loadGitHubHeader()
