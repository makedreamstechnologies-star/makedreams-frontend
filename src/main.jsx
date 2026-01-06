import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AlertProvider } from './context/AlertProvider.jsx'
import { ConfirmProvider } from './context/ConfirmProvider.jsx'

createRoot(document.getElementById('root')).render(
  <AlertProvider>
    <ConfirmProvider>
      <App />
    </ConfirmProvider>
  </AlertProvider>
)