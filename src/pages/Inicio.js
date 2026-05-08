import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const DESTACADOS = [
  { img: 'camiseta.png', nombre: 'Camiseta Fútbol', precio: 45 },
  { img: 'movil.png',    nombre: 'Móvil',           precio: 100 },
  { img: 'vestido.png',  nombre: 'Vestido',          precio: 20 },
  { img: 'raqueta.png',  nombre: 'Raqueta Tenis',    precio: 20 },
];

function Inicio() {
  // Inicializar el carrusel de Bootstrap al montar el componente
  useEffect(() => {
    if (window.bootstrap) {
      const el = document.getElementById('carruselInicio');
      if (el) {
        new window.bootstrap.Carousel(el, { interval: 4000, ride: 'carousel' });
      }
    }
  }, []);

  return (
    <>
      {/* CARRUSEL */}
      <div className="slider-wrapper">
        <div
          id="carruselInicio"
          className="carousel slide"
          data-bs-ride="carousel"
          data-bs-interval="4000"
        >
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#carruselInicio" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carruselInicio" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carruselInicio" data-bs-slide-to="2" aria-label="Slide 3"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="slide-item slide-1">
                <h2>¡Bienvenido a 1000articulos!</h2>
                <p>Compra y vende miles de artículos al mejor precio.</p>
                <Link to="/catalogo" className="btn-slide">Ver catálogo</Link>
              </div>
            </div>
            <div className="carousel-item">
              <div className="slide-item slide-2">
                <h2>¿Tienes algo que vender?</h2>
                <p>Publica tu artículo gratis y llega a miles de compradores.</p>
                <Link to="/vender" className="btn-slide">Vender ahora</Link>
              </div>
            </div>
            <div className="carousel-item">
              <div className="slide-item slide-3">
                <h2>Ofertas de hoy</h2>
                <p>Encuentra los mejores precios en moda, electrónica y deporte.</p>
                <Link to="/catalogo" className="btn-slide">Ver ofertas</Link>
              </div>
            </div>
          </div>
          {/* <button className="carousel-control-prev" type="button" data-bs-target="#carruselInicio" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carruselInicio" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button> */}
          <button
  className="carousel-control-prev"
  type="button"
  data-bs-target="#carruselInicio"
  data-bs-slide="prev"
  aria-label="Anterior"
>
  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
</button>

<button
  className="carousel-control-next"
  type="button"
  data-bs-target="#carruselInicio"
  data-bs-slide="next"
  aria-label="Siguiente"
>
  <span className="carousel-control-next-icon" aria-hidden="true"></span>
</button>
        </div>
      </div>

      {/* VÍDEOS */}
<section className="container-fluid px-4 mb-4">
  <h2 className="section-title">
    Ventajas de comprar artículos de segunda mano
  </h2>

  <div className="row g-4 justify-content-center align-items-start">

    {/* YOUTUBE */}
    <div className="col-12 col-lg-6">
      <div className="ratio ratio-16x9">
        <iframe
          src="https://www.youtube.com/embed/xkMooogguw0"
          title="Ventajas comprar de segunda mano"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>

    {/* VIDEO LOCAL */}
    <div className="col-12 col-lg-6">
      <div className="ratio ratio-16x9">
        <video controls>
          <source src="video/video.mp4" type="video/mp4" />
          Tu navegador no soporta vídeo HTML5.
        </video>
      </div>
    </div>

  </div>
</section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="container-fluid px-4 mb-4">
        <h2 className="section-title">Productos destacados del día</h2>
        <div className="row g-3">
          {DESTACADOS.map((p) => (
            <div key={p.nombre} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <ProductCard img={p.img} nombre={p.nombre} precio={p.precio} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Inicio;