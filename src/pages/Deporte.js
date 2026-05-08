import React from 'react';
import ProductosCategoria from '../components/ProductosCategoria';

const PRODUCTOS = [
  { img: 'camiseta.png', nombre: 'Camiseta Fútbol', precio: 45 },
  { img: 'raqueta.png',  nombre: 'Raqueta Tenis',   precio: 20 },
];

const FILTROS = [
  { id: 'barato', label: 'Menos de 25€', test: (p) => p < 25 },
  { id: 'medio',  label: '25€ - 50€',   test: (p) => p >= 25 && p <= 50 },
  { id: 'caro',   label: 'Más de 50€',  test: (p) => p > 50 },
];

function Deporte() {
  return (
    <ProductosCategoria
      titulo="Deporte"
      descripcion="Material deportivo de segunda mano"
      productos={PRODUCTOS}
      filtros={FILTROS}
    />
  );
}

export default Deporte;
