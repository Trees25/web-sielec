import PaginaInicio from "./components/pages/PaginaInicio"
import PaginaAutomatizacion from "./components/pages/PaginaAutomatizacion";
import PaginaEnergia from "./components/pages/PaginaEnergia";
import PaginaInyeccion from "./components/pages/PaginaInyeccion";
import PaginaMineria from "./components/pages/PaginaMineria";
import PaginaIndustria from "./components/pages/PaginaIndustria";
import Pagina404 from "./components/pages/Pagina404";
import Footer from "./components/layout/Footer";
import Navegacion from "./components/layout/Navegacion";
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from "react";

const ScrollToTop = () => {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navegacion />
      <Routes>
        <Route path="/" element={<PaginaInicio />} />
        <Route path="*" element={<Pagina404 />} />
        <Route path="/automatizacion" element={<PaginaAutomatizacion />} />
        <Route path="/energia-solar" element={<PaginaEnergia />} />
        <Route path="/inyeccion" element={<PaginaInyeccion />} />
        <Route path="/mineria" element={<PaginaMineria />} />
        <Route path="/industria" element={<PaginaIndustria />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App

