import React from 'react';
import ProductosCategoria from '../components/ProductosCategoria';

const PRODUCTOS = [
  { img: 'movil.png', nombre: 'Móvil', precio: 100 },
];

const FILTROS = [
  { id: 'barato', label: 'Menos de 50€',  test: (p) => p < 50 },
  { id: 'medio',  label: '50€ - 150€',   test: (p) => p >= 50 && p <= 150 },
  { id: 'caro',   label: 'Más de 150€',  test: (p) => p > 150 },
];

function Electronica() {
  return (
    <ProductosCategoria
      titulo="Electrónica"
      descripcion="Móviles, tablets y gadgets de segunda mano"
      productos={PRODUCTOS}
      filtros={FILTROS}
    />
  );
}

export default Electronica;
