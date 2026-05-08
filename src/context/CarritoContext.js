import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// 1. Crear el contexto
const CarritoContext = createContext(null);

// 2. Provider: envuelve toda la app y expone el estado
export function CarritoProvider({ children }) {
  // Estado del carrito — se inicializa desde localStorage si existe
  const [carrito, setCarrito] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('carrito_1000') || '[]');
    } catch {
      return [];
    }
  });

  // Estado del toast (notificación)
  const [toast, setToast] = useState({ visible: false, msg: '', tipo: '' });

  // Sincronizar carrito con localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('carrito_1000', JSON.stringify(carrito));
  }, [carrito]);

  // Número total de artículos (para el contador del navbar)
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  // Mostrar un toast durante ~2 segundos
  const mostrarToast = useCallback((msg, tipo = 'ok') => {
    setToast({ visible: true, msg, tipo });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 2400);
  }, []);

  // Añadir producto (o incrementar cantidad si ya existe)
  const agregarAlCarrito = useCallback((nombre, precio) => {
    setCarrito(prev => {
      const idx = prev.findIndex(i => i.nombre === nombre);
      if (idx >= 0) {
        const nuevo = [...prev];
        nuevo[idx] = { ...nuevo[idx], cantidad: nuevo[idx].cantidad + 1 };
        return nuevo;
      }
      return [...prev, { nombre, precio: parseFloat(precio), cantidad: 1 }];
    });
    mostrarToast('✓ ' + nombre + ' añadido al carrito', 'ok');
  }, [mostrarToast]);

  // Eliminar un producto por índice
  const eliminarDelCarrito = useCallback((idx) => {
    setCarrito(prev => {
      const nombre = prev[idx]?.nombre;
      mostrarToast(nombre + ' eliminado del carrito', 'err');
      return prev.filter((_, i) => i !== idx);
    });
  }, [mostrarToast]);

  // Cambiar cantidad (+1 o -1); si llega a 0 se elimina
  const cambiarCantidad = useCallback((idx, delta) => {
    setCarrito(prev => {
      const nuevo = [...prev];
      nuevo[idx] = { ...nuevo[idx], cantidad: nuevo[idx].cantidad + delta };
      if (nuevo[idx].cantidad <= 0) nuevo.splice(idx, 1);
      return nuevo;
    });
  }, []);

  // Vaciar el carrito completo
  const vaciarCarrito = useCallback(() => {
    setCarrito([]);
  }, []);

  // Valor que se expone a todos los componentes hijos
  const valor = {
    carrito,
    totalItems,
    agregarAlCarrito,
    eliminarDelCarrito,
    cambiarCantidad,
    vaciarCarrito,
    toast,
    mostrarToast,
  };

  return (
    <CarritoContext.Provider value={valor}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  return useContext(CarritoContext);
}
