import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import App, { forhandslastSide } from './App.jsx'

// Primero se carga el trozo de la página actual (React.lazy) y luego se pinta
// de una vez, de forma síncrona: así el primer fotograma ya es la página de
// verdad y la transición entre páginas (View Transitions, index.html) funde
// página con página, sin pasar por el loader ni por un hueco vacío.
// El <script> lleva blocking="render": el navegador no pinta hasta que esto acaba.
try {
  await forhandslastSide(window.location.pathname)
} catch {
  // si falla la carga anticipada, React.lazy lo vuelve a intentar al pintar
}

const root = createRoot(document.getElementById('root'))
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
