import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Productos from './pages/Productos'
import Contacto from './pages/Contacto'
import Hombre from './pages/Hombre'
import Mujer from './pages/Mujer'

function App() {

  return (

    <>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/productos" element={<Productos />}>
          <Route path="hombre" element={<Hombre />} />
          <Route path="mujer" element={<Mujer />} />
        </Route>

        <Route path="/contacto" element={<Contacto />} />

        <Route path="/hombre" element={<Hombre />} />

        <Route path="/mujer" element={<Mujer />} />

      </Routes>

      <Footer />

    </>

  )

}

export default App