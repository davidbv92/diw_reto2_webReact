import React from 'react';
import ProductosCategoria from '../components/ProductosCategoria';

const PRODUCTOS = [
  { img: 'vestido.png',  nombre: 'Vestido',  precio: 20 },
  { img: 'chaqueta.png', nombre: 'Chaqueta', precio: 30 },
  { img: 'zapatos.png',  nombre: 'Zapatos',  precio: 15 },
];

const FILTROS = [
  { id: 'barato', label: 'Menos de 25€', test: (p) => p < 25 },
  { id: 'medio',  label: '25€ - 50€',   test: (p) => p >= 25 && p <= 50 },
  { id: 'caro',   label: 'Más de 50€',  test: (p) => p > 50 },
];

function Moda() {
  return (
    <ProductosCategoria
      titulo="Moda"
      descripcion="Ropa, calzado y accesorios de segunda mano"
      productos={PRODUCTOS}
      filtros={FILTROS}
    />
  );
}

export default Moda;
