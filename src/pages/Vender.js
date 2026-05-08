import React, { useState } from 'react';
import { useCarrito } from '../context/CarritoContext';

const INICIAL = {
  nombre: '', descripcion: '', estado: '',
  precio: '', categoria: '', ubicacion: '',
  foto: '', hashtags: '',
};

function Vender() {
  const { mostrarToast } = useCarrito();
  const [form, setForm]     = useState(INICIAL);
  const [errores, setErrores] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = [];
    if (!form.nombre.trim())                      errs.push('El nombre del artículo es obligatorio.');
    if (form.descripcion.length < 10)             errs.push('La descripción debe tener al menos 10 caracteres.');
    if (!form.estado)                             errs.push('Selecciona el estado del artículo.');
    const precio = parseFloat(form.precio);
    if (isNaN(precio) || precio < 0)              errs.push('El precio no es válido.');
    if (!form.categoria)                          errs.push('Selecciona una categoría.');
    if (!form.ubicacion.trim())                   errs.push('La ubicación es obligatoria.');
    if (!form.foto)                               errs.push('Debes subir una foto del artículo.');

    if (errs.length > 0) { setErrores(errs); return; }
    setErrores([]);
    mostrarToast('¡Artículo publicado correctamente!', 'ok');
    setForm(INICIAL);
  };

  return (
    <div className="form-vender-card">
      <h2 style={{ color: 'var(--azul)', marginBottom: 4 }}>Vender un artículo</h2>
      <p style={{ color: '#666', fontSize: 14, marginBottom: 20, textAlign: 'center' }}>
        Publica tu artículo gratis y llega a miles de compradores
      </p>
      <form onSubmit={handleSubmit} noValidate>

        <label htmlFor="nombre">Nombre del artículo</label>
        <input type="text" id="nombre" name="nombre"
          placeholder="Ej: Camiseta Nike talla M"
          value={form.nombre} onChange={handleChange} />

        <label htmlFor="descripcion">Descripción</label>
        <textarea id="descripcion" name="descripcion" rows="4"
          placeholder="Describe el estado, talla, características..."
          value={form.descripcion} onChange={handleChange} />

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <label htmlFor="estado">Estado</label>
            <select id="estado" name="estado" value={form.estado} onChange={handleChange}>
              <option value="">Selecciona...</option>
              <option value="nuevo">Nuevo</option>
              <option value="como_nuevo">Como nuevo</option>
              <option value="buen_estado">Buen estado</option>
              <option value="usado">Usado</option>
            </select>
          </div>
          <div className="col-12 col-md-6">
            <label htmlFor="precio">Precio (€)</label>
            <input type="number" id="precio" name="precio"
              step="0.01" min="0" placeholder="0.00"
              value={form.precio} onChange={handleChange} />
          </div>
        </div>

        <label htmlFor="categoria">Categoría</label>
        <select id="categoria" name="categoria" value={form.categoria} onChange={handleChange}>
          <option value="">Selecciona una categoría...</option>
          <option value="moda">Moda</option>
          <option value="electronica">Electrónica</option>
          <option value="deporte">Deporte</option>
        </select>

        <label htmlFor="ubicacion">Ubicación</label>
        <input type="text" id="ubicacion" name="ubicacion"
          placeholder="Ej: Gijón, Asturias"
          value={form.ubicacion} onChange={handleChange} />

        <label htmlFor="foto">Foto del artículo</label>
        <input type="file" id="foto" name="foto" accept="image/*"
          onChange={(e) => setForm({ ...form, foto: e.target.value })} />

        <label htmlFor="hashtags">Hashtags (separados por comas)</label>
        <input type="text" id="hashtags" name="hashtags"
          placeholder="Ej: #moda, #ropa, #nike"
          value={form.hashtags} onChange={handleChange} />

        <button type="submit" className="btn-submit">Publicar artículo</button>

        {errores.length > 0 && (
          <div className="form-errores" style={{ display: 'block' }}>
            {errores.map((err, i) => <div key={i}>{err}</div>)}
          </div>
        )}
      </form>
    </div>
  );
}

export default Vender;
