import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CarritoProvider } from './context/CarritoContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Moda from './pages/Moda';
import Electronica from './pages/Electronica';
import Deporte from './pages/Deporte';
import Carrito from './pages/Carrito';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Vender from './pages/Vender';
import Contacto from './pages/Contacto';
import Multimedia from './pages/Multimedia';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <Router>
          <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <main className="main-content" style={{ flex: 1 }}>
              <Routes>
                <Route path="/"                     element={<Inicio />} />
                <Route path="/catalogo"             element={<Catalogo />} />
                <Route path="/catalogo/moda"        element={<Moda />} />
                <Route path="/catalogo/electronica" element={<Electronica />} />
                <Route path="/catalogo/deporte"     element={<Deporte />} />
                <Route path="/carrito"              element={<Carrito />} />
                <Route path="/login"                element={<Login />} />
                <Route path="/registro"             element={<Registro />} />
                <Route path="/vender"               element={<Vender />} />
                <Route path="/contacto"             element={<Contacto />} />
                <Route path="/multimedia" element={<Multimedia />} />
              </Routes>
            </main>
            <Footer />
            <Toast />
          </div>
        </Router>
      </CarritoProvider>
    </AuthProvider>
    
  );
}

export default App;
