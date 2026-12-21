import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'

// After a deploy, an open tab asks for page chunks that no longer exist.
// The server answers with index.html, so the import fails. Reload to get the
// new build. The timestamp stops a reload loop if the chunk is broken.
const RELOAD_KEY = 'chunkReloadAt'
window.addEventListener('vite:preloadError', (event) => {
    try {
        const last = Number(sessionStorage.getItem(RELOAD_KEY))
        if (Date.now() - last < 10_000) return
        sessionStorage.setItem(RELOAD_KEY, String(Date.now()))
    } catch {
        // Storage can be blocked. Do not reload, because a loop is possible.
        return
    }
    event.preventDefault()
    window.location.reload()
})

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
)
