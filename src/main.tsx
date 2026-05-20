import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/Header.tsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.tsx'
import AboutProject from './pages/AboutProjetc.tsx'
import Meals from './pages/Meals.tsx'
import MealDetails from './components/MealDetails.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" index element={<Home />} />
        <Route path="/about-project" element={<AboutProject />} />
        <Route path="/meals" element={<Meals />} />
        <Route path="/meals/:id" element={<MealDetails />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
