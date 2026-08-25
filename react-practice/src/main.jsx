import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Success from './components/success.jsx'
import Fail from './components/fail.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

      <Routes>

        <Route path='/' element={<App />} ></Route>
        <Route path='/success' element={<Success />} ></Route>
        <Route path='/fail' element={<Fail />} ></Route>

      </Routes>

    </BrowserRouter>

  </StrictMode>,
)
