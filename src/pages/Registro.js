import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';

const INICIAL = {
  correo: '', nombre: '', telefono: '',
  usuario: '', password: '', repetir: '',
};

function Registro() {
  const { mostrarToast } = useCarrito();
  const [form, setForm]     = useState(INICIAL);
  const [showPass, setShowPass] = useState(false);
  const [errores, setErrores]   = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = [];
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailReg.test(form.correo))        errs.push('El correo no tiene un formato válido.');
    if (!form.nombre.trim())                errs.push('El nombre es obligatorio.');
    if (!/^\d{7,15}$/.test(form.telefono)) errs.push('El teléfono no tiene un formato válido.');
    if (!form.usuario.trim())               errs.push('El nombre de usuario es obligatorio.');
    if (form.password.length < 6)          errs.push('La contraseña debe tener al menos 6 caracteres.');
    if (form.password !== form.repetir)    errs.push('Las contraseñas no coinciden.');

    if (errs.length > 0) { setErrores(errs); return; }
    setErrores([]);
    localStorage.setItem('usuario_registrado', JSON.stringify({
      correo: form.correo,
      password: form.password,
      usuario: form.usuario,
    }));
    mostrarToast('¡Cuenta creada! Ya puedes iniciar sesión con tus credenciales.', 'ok');
    setForm(INICIAL);
  };

  return (
    <div className="form-card">
      <h2>Crear cuenta</h2>
      <p className="subtitulo">Rellena los datos para registrarte</p>
      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="correo">Correo electrónico</label>
        <input type="email" id="correo" name="correo"
          placeholder="tuemail@correo.com" autoComplete="email"
          value={form.correo} onChange={handleChange} />

        <label htmlFor="nombre">Nombre completo</label>
        <input type="text" id="nombre" name="nombre"
          placeholder="Juan García" autoComplete="name"
          value={form.nombre} onChange={handleChange} />

        <label htmlFor="telefono">Teléfono</label>
        <input type="tel" id="telefono" name="telefono"
          placeholder="600123456" autoComplete="tel"
          value={form.telefono} onChange={handleChange} />

        <label htmlFor="usuario">Nombre de usuario</label>
        <input type="text" id="usuario" name="usuario"
          placeholder="juangarcia99" autoComplete="username"
          value={form.usuario} onChange={handleChange} />

        <label htmlFor="password">Contraseña</label>
        <div className="password-wrapper">
          <input
            type={showPass ? 'text' : 'password'}
            id="password" name="password"
            placeholder="Mínimo 6 caracteres" autoComplete="new-password"
            value={form.password} onChange={handleChange}
          />
          <span
            className="toggle-password"
            role="button" tabIndex={0}
            onClick={() => setShowPass((v) => !v)}
            onKeyPress={(e) => e.key === 'Enter' && setShowPass((v) => !v)}
          >👁️</span>
        </div>

        <label htmlFor="repetir">Repetir contraseña</label>
        <input type="password" id="repetir" name="repetir"
          placeholder="Repite tu contraseña" autoComplete="new-password"
          value={form.repetir} onChange={handleChange} />

        <button type="submit" className="btn-submit">Registrarse</button>

        {errores.length > 0 && (
          <div className="form-errores" style={{ display: 'block' }}>
            {errores.map((err, i) => <div key={i}>{err}</div>)}
          </div>
        )}
      </form>
      <p className="form-link">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}

export default Registro;
