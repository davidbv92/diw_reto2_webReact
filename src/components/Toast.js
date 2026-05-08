import React from 'react';
import { useCarrito } from '../context/CarritoContext';

function Toast() {
  const { toast } = useCarrito();

  const bg =
    toast.tipo === 'ok'  ? '#28a745' :
    toast.tipo === 'err' ? '#dc3545' : '#333';

  return (
    <div
      id="toast"
      style={{
        display: toast.visible ? 'block' : 'none',
        background: bg,
      }}
    >
      {toast.msg}
    </div>
  );
}

export default Toast;
