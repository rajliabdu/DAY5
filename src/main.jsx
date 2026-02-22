import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserProvider from "./component/context/UserContext.jsx"
import Themeprovider from './component/context/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(
<Themeprovider>
  <StrictMode>
    <App />,
  </StrictMode>
</Themeprovider>
)
