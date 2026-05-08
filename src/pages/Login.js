import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext';
import { useAuth } from '../context/AuthContext';

function Login() {
  const { mostrarToast } = useCarrito();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [correo, setCorreo]   = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errores, setErrores]   = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = [];
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailReg.test(correo)) errs.push('Introduce un correo con formato válido.');
    if (!password)              errs.push('La contraseña es obligatoria.');

    if (errs.length > 0) { setErrores(errs); return; }

    // Validar contra el usuario registrado
    const guardado = JSON.parse(localStorage.getItem('usuario_registrado') || 'null');
    if (!guardado || guardado.correo !== correo || guardado.password !== password) {
      setErrores(['Correo o contraseña incorrectos.']);
      return;
    }

    setErrores([]);
    login(correo);
    mostrarToast('¡Bienvenido, ' + correo + '!', 'ok');
    navigate('/');
  };

  return (
    <div className="form-card">
      <h2>Iniciar Sesión</h2>
      <p className="subtitulo">Introduce tus credenciales para acceder</p>
      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="correo">Correo electrónico</label>
        <input
          type="email" id="correo"
          placeholder="usuario@correo.com"
          autoComplete="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <label htmlFor="password">Contraseña</label>
        <div className="password-wrapper">
          <input
            type={showPass ? 'text' : 'password'}
            id="password"
            placeholder="••••••••"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="toggle-password"
            role="button"
            tabIndex={0}
            onClick={() => setShowPass((v) => !v)}
            onKeyPress={(e) => e.key === 'Enter' && setShowPass((v) => !v)}
          >👁️</span>
        </div>

        <button type="submit" className="btn-submit">Iniciar Sesión</button>

        {errores.length > 0 && (
          <div className="form-errores" style={{ display: 'block' }}>
            {errores.map((err, i) => <div key={i}>{err}</div>)}
          </div>
        )}
      </form>
      <p className="form-link">
        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
      </p>
    </div>
  );
}

export default Login;