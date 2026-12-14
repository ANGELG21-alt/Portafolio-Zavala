import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Programacion from './pages/Programacion'
import Tanatopraxia from './pages/Tanatopraxia'
import Artistica from './pages/Artistica'
import Contacto from './pages/Contacto'
import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programacion" element={<Programacion />} />
          
        <Route path="/Tanatopraxia" element={<Tanatopraxia />} />
        <Route path="/Artistica" element={<Artistica />} /> 
        <Route path="/Contacto" element={<Contacto />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App