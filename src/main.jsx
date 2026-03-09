import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/index.jsx";
import { GhibliProvider } from "./context/GhibliContext.jsx";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GhibliProvider>
      <RouterProvider router={router} />
    </GhibliProvider>
  </StrictMode>,
)
