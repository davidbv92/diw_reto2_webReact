import React, { useState } from 'react';
import { useCarrito } from '../context/CarritoContext';

function ProductCard({ img, nombre, precio }) {
  const { agregarAlCarrito } = useCarrito();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    agregarAlCarrito(nombre, precio);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="product-card">
      {/* <img src={'img/' + img} alt={'Imagen de '+nombre} /> */}
      <img src={'/img/' + img} alt={'Imagen de ' + nombre} />
      <h3>{nombre}</h3>
      <h2 className="price">{precio}€</h2>
      {/* <span class="price">45€</span> */}
      <div className="btn-group-prod">
        <button className="btn-detail">Ver detalle</button>
        <button
          className={'btn-cart' + (added ? ' added' : '')}
          onClick={handleAdd}
          disabled={added}
        >
          {added ? '✓ Añadido' : 'Añadir al carrito'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
