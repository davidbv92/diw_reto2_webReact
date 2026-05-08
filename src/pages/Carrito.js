import React from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';

function Carrito() {
  const { carrito, eliminarDelCarrito, cambiarCantidad, vaciarCarrito, mostrarToast } = useCarrito();

  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  const handleComprar = () => {
    vaciarCarrito();
    mostrarToast('¡Compra realizada con éxito! Gracias.', 'ok');
  };

  // Carrito vacío
  if (carrito.length === 0) {
    return (
      <div className="container-fluid px-4 mb-4" style={{ maxWidth: 900 }}>
        <h2 className="section-title">Carrito de compras</h2>
        <div className="carrito-vacio">
          <div className="icono">🛒</div>
          <p>Tu carrito está vacío.</p>
          <Link
            to="/catalogo"
            className="btn-detail"
            style={{ textDecoration: 'none', padding: '10px 24px' }}
          >
            Ver catálogo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4 mb-4" style={{ maxWidth: 900 }}>
      <h2 className="section-title">Carrito de compras</h2>
      <div className="table-responsive">
        <table className="carrito-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {carrito.map((item, idx) => (
              <tr key={idx}>
                <td data-label="Producto">{item.nombre}</td>
                <td data-label="Precio">{item.precio.toFixed(2)}€</td>
                <td data-label="Cantidad">
                  <button className="qty-btn" onClick={() => cambiarCantidad(idx, -1)}>−</button>
                  <span className="qty-display">{item.cantidad}</span>
                  <button className="qty-btn" onClick={() => cambiarCantidad(idx, +1)}>+</button>
                </td>
                <td data-label="Subtotal">{(item.precio * item.cantidad).toFixed(2)}€</td>
                <td data-label="Acción">
                  <button className="btn-eliminar" onClick={() => eliminarDelCarrito(idx)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" style={{ textAlign: 'right' }}>Total:</td>
              <td colSpan="2">{total.toFixed(2)}€</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <button className="btn-checkout" onClick={handleComprar}>
        ✓ Finalizar compra
      </button>
    </div>
  );
}

export default Carrito;
