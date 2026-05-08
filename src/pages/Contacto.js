import React, { useState } from 'react';
import { useCarrito } from '../context/CarritoContext';

function Contacto() {
  const { mostrarToast } = useCarrito();
  const [tipo, setTipo]       = useState('');
  const [correo, setCorreo]   = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errores, setErrores] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = [];
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!tipo)                       errs.push('Selecciona un tipo de problema.');
    if (!emailReg.test(correo))      errs.push('Introduce un correo válido.');
    if (mensaje.length < 10)         errs.push('El mensaje debe tener al menos 10 caracteres.');

    if (errs.length > 0) { setErrores(errs); return; }
    setErrores([]);
    mostrarToast('Mensaje enviado. ¡Gracias por contactarnos!', 'ok');
    setTipo(''); setCorreo(''); setMensaje('');
  };

  return (
    <div className="form-card">
      <h2>Contacto</h2>
      <p className="subtitulo">¿Tienes algún problema? Te ayudamos.</p>
      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="tipo">Tipo de problema</label>
        <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecciona una opción...</option>
          <option value="cuenta">Problema con mi cuenta</option>
          <option value="compra">Problema con una compra</option>
          <option value="venta">Problema con una venta</option>
          <option value="otro">Otro</option>
        </select>

        <label htmlFor="correo">Correo de contacto</label>
        <input type="email" id="correo" placeholder="tuemail@correo.com"
          autoComplete="email"
          value={correo} onChange={(e) => setCorreo(e.target.value)} />

        <label htmlFor="mensaje">Explica tu problema</label>
        <textarea id="mensaje" rows="5"
          placeholder="Describe tu consulta con detalle..."
          value={mensaje} onChange={(e) => setMensaje(e.target.value)} />

        <button type="submit" className="btn-submit">Enviar mensaje</button>

        {errores.length > 0 && (
          <div className="form-errores" style={{ display: 'block' }}>
            {errores.map((err, i) => <div key={i}>{err}</div>)}
          </div>
        )}
      </form>
    </div>
  );
}

export default Contacto;
