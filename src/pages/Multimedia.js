import React from 'react';

function Multimedia() {
  return (
    <div className="container-fluid px-4 mb-4" style={{ maxWidth: 1000 }}>
      <h2 className="section-title">Multimedia</h2>

      <p className="text-center text-muted mb-4">
        Descubre cómo funciona 1000articulos y las ventajas de la segunda mano
      </p>

      {/* CONTENEDOR RESPONSIVE */}
      <div className="row g-4 align-items-stretch">

        {/* YOUTUBE */}
        <div className="col-12 col-lg-6">
          <div
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              background: '#000'
            }}
          >
            <div className="ratio ratio-16x9">
              <iframe
                src="https://www.youtube.com/embed/xkMooogguw0"
                title="Ventajas de comprar de segunda mano"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <p className="text-center mt-2">
            Ventajas de comprar de segunda mano
          </p>
        </div>

        {/* VIDEO LOCAL */}
        <div className="col-12 col-lg-6">
          <div
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              background: '#000'
            }}
          >
            <video
              controls
              style={{ width: '100%', display: 'block' }}
            >
              <source src="video/video.mp4" type="video/mp4" />
              Tu navegador no soporta la reproducción de vídeo.
            </video>
          </div>

          <p className="text-center mt-2">
            Cómo usar la web 1000articulos
          </p>
        </div>

      </div>
    </div>
  );
}

export default Multimedia;