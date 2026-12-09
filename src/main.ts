import './style.css'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  app.innerHTML = `
    <main class="app">
      <h1>Clima</h1>
    </main>
  `
}
