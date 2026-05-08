import React, { useState } from 'react';
import ProductCard from './ProductCard';

function ProductosCategoria({ titulo, descripcion, productos, filtros }) {
  const [filtroActivo, setFiltroActivo] = useState('todo');

  const productosFiltrados = productos.filter((producto) => {
    if (filtroActivo === 'todo') return true;
    const f = filtros.find((f) => f.id === filtroActivo);
    return f ? f.test(producto.precio) : true;
  });

  return (
    <div className="container-fluid px-4 mb-4">
      <h2 className="section-title">{titulo}</h2>
      <p className="text-center text-muted mb-2">{descripcion}</p>

      {/* Barra de filtros */}
      <div className="filtros-bar mb-3">
        <button
          className={'filtro-btn' + (filtroActivo === 'todo' ? ' activo' : '')}
          onClick={() => setFiltroActivo('todo')}
        >
          Todos
        </button>
        {filtros.map((f) => (
          <button
            key={f.id}
            className={'filtro-btn' + (filtroActivo === f.id ? ' activo' : '')}
            onClick={() => setFiltroActivo(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid de productos */}
      <div className="row g-3">
        {productosFiltrados.map((p) => (
          <div key={p.nombre} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard img={p.img} nombre={p.nombre} precio={p.precio} />
          </div>
        ))}
      </div>

      {productosFiltrados.length === 0 && (
        <p className="text-center text-muted mt-4">
          No hay productos con ese filtro.
        </p>
      )}
    </div>
  );
}

export default ProductosCategoria;
