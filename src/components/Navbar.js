import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { totalItems } = useCarrito();
  const { usuario, logout } = useAuth();
  const location = useLocation();
  const path = location.pathname;

  const isActive = (to) => {
    if (to === '/') return path === '/';
    return path.startsWith(to);
  };

  return (
    <header className="header-fixed">
      <div className="header-top">
        <img src="/img/logo.png" alt="Logo 1000articulos" className="logo" />
        <h1 className="site-title">1000articulos</h1>
      </div>
      <nav className="navbar navbar-expand-lg navbar-1000">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Abrir menú"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-center" id="navMenu">
            <ul className="navbar-nav gap-1">

              <li className="nav-item">
                <Link className={'nav-link' + (isActive('/') ? ' active' : '')} to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + (isActive('/catalogo') ? ' active' : '')} to="/catalogo">Catálogo</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + (isActive('/vender') ? ' active' : '')} to="/vender">Vender</Link>
              </li>
              <li className="nav-item">
                <Link className={'nav-link' + (isActive('/multimedia') ? ' active' : '')} to="/multimedia">Multimedia</Link>
              </li>

              {/* Si no hay sesión: mostrar Login y Registro */}
              {!usuario && (
                <>
                  <li className="nav-item">
                    <Link className={'nav-link' + (isActive('/login') ? ' active' : '')} to="/login">Iniciar Sesión</Link>
                  </li>
                  <li className="nav-item">
                    <Link className={'nav-link' + (isActive('/registro') ? ' active' : '')} to="/registro">Registrarse</Link>
                  </li>
                </>
              )}

              {/* Si hay sesión: mostrar correo y Cerrar sesión */}
              {usuario && (
                <>
                  <li className="nav-item">
                    <span className="nav-link" style={{ opacity: 0.85, cursor: 'default' }}>
                      👤 {usuario}
                    </span>
                  </li>
                  <li className="nav-item">
                    <button
                      className="nav-link"
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                      onClick={logout}
                    >
                      Cerrar sesión
                    </button>
                  </li>
                </>
              )}

            </ul>
          </div>
          <Link to="/carrito" className="nav-link carrito-nav-link ms-2" aria-label="Ver carrito">
            <img src="/img/carrito.png" alt="" />
            {/* <span
              id="carrito-contador"
              style={{ display: totalItems > 0 ? 'flex' : 'none' }}
            >
              {totalItems}
            </span> */}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;