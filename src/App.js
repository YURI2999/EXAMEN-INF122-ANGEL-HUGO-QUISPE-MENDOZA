import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import NavBar from "./Componentes/NavBar/NavBar";
import Home from "./Componentes/Home/Home";
import Footer from "./Componentes/Footer/Footer";

import Escaners from "./Componentes/Escaners/Escaners";
import Portatiles from "./Componentes/Portatiles/Portatiles";
import Pcescritorio from "./Componentes/Pcescritorio/Pcescritorio";
import Impresoras from "./Componentes/Impresoras/Impresoras";
import Contactanos from "./Componentes/Contactanos/Contactanos";
import Comprar from "./Componentes/Comprar/Comprar";
import Venta from "./Componentes/Venta/Venta";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Escaners" element={<Escaners />} />
          <Route path="/Portatiles" element={<Portatiles />} />
          <Route path="/Pcescritorio" element={<Pcescritorio />} />
          <Route path="/Impresoras" element={<Impresoras />} />
          <Route path="/contactos" element={<Contactanos />} />
          <Route path="/comprar" element={<Comprar />} />
          <Route path="/venta" element={<Venta />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;