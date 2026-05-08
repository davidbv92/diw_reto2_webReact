import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <p>© 2025 1000articulos – Todos los derechos reservados</p>
        <Link to="/contacto" className="footer-link">Contacto</Link>
      </div>
    </footer>
  );
}

export default Footer;
