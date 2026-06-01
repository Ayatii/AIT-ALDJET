import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Offline fonts - Cairo (all weights)
import '@fontsource/cairo/300.css'
import '@fontsource/cairo/400.css'
import '@fontsource/cairo/500.css'
import '@fontsource/cairo/600.css'
import '@fontsource/cairo/700.css'

// Offline fonts - Aref Ruqaa (Islamic calligraphy)
import '@fontsource/aref-ruqaa/400.css'
import '@fontsource/aref-ruqaa/700.css'

import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
