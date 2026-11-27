import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { HashRouter } from "react-router-dom"
import { LanguageProvider } from "./LanguageContext"
import "./index.css"
import App from "./App"

// Entry point
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </LanguageProvider>
  </StrictMode>,
)
