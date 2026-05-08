import React from 'react';
import { Link } from 'react-router-dom';

const CATEGORIAS = [
  { to: '/catalogo/moda',        img: 'moda.png',        nombre: 'Moda',        desc: 'Ropa, zapatos y accesorios' },
  { to: '/catalogo/electronica', img: 'electronica.png', nombre: 'Electrónica', desc: 'Móviles, tablets y más' },
  { to: '/catalogo/deporte',     img: 'deporte.png',     nombre: 'Deporte',     desc: 'Material deportivo de segunda mano' },
];

function Catalogo() {
  return (
    <div className="container-fluid px-4 mb-4">
      <h2 className="section-title">Catálogo de Artículos</h2>
      <p className="text-center text-muted mb-4">Explora nuestras categorías disponibles</p>
      <div className="row g-3 justify-content-center">
        {CATEGORIAS.map(({ to, img, nombre, desc }) => (
          <div key={to} className="col-12 col-sm-6 col-md-4">
            <Link to={to} className="category-link">
              <article className="product-card">
                <img src={'/img/' + img} alt={'Imagen de '+nombre} />
                <h3>{nombre}</h3>
                <p className="text-muted" style={{ fontSize: 14 }}>{desc}</p>
              </article>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalogo;
