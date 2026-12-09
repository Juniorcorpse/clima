import './style.css'

const appRoot = document.querySelector<HTMLElement>('.app')
const searchForm = document.querySelector<HTMLFormElement>('#search-form')
const cityInput = document.querySelector<HTMLInputElement>('#city-input')
const searchButton = document.querySelector<HTMLButtonElement>('#search-button')
const weatherCard = document.querySelector<HTMLElement>('.weather-card')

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

searchForm?.addEventListener('submit', (event) => {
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
  window.setTimeout(() => setWeatherState('empty'), 800)
})
