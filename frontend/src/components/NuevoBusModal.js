import React, { useState } from 'react';
import { crearBus } from '../api/client';

function NuevoBusModal({ onCerrar, onSuccess }) {
  const [form, setForm] = useState({
    codigo: '',
    placa: '',
    capacidad: '',
    modelo: '',
    estado: 'activo',
  });
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError(null);

    if (!form.codigo || !form.placa || !form.capacidad) {
      setError('Código, placa y capacidad son obligatorios');
      return;
    }

    setEnviando(true);
    try {
      await crearBus({
        ...form,
        capacidad: parseInt(form.capacidad),
      });
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear el bus');
    } finally {
      setEnviando(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1.5px solid #e2e8f0',
    fontSize: '0.9rem',
    outline: 'none',
    background: '#f8fafc',
  };

  const labelStyle = {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: '#475569',
    marginBottom: '6px',
    display: 'block',
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
  };

  return (
    <div className="modal-overlay" onClick={onCerrar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e293b' }}>
              🚌 Registrar Nuevo Bus
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
              Completa los datos del vehículo
            </p>
          </div>
          <button
            onClick={onCerrar}
            style={{
              background: '#f1f5f9',
              border: 'none',
              borderRadius: '8px',
              padding: '6px 12px',
              cursor: 'pointer',
              fontSize: '1rem',
              color: '#64748b',
              fontWeight: '700',
            }}
          >
            ✕
          </button>
        </div>

        {/* Formulario */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* Codigo y placa */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Código</label>
              <input
                name="codigo"
                value={form.codigo}
                onChange={handleChange}
                placeholder="Ej: MET-005"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Placa</label>
              <input
                name="placa"
                value={form.placa}
                onChange={handleChange}
                placeholder="Ej: F1E-345"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Capacidad y modelo */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Capacidad</label>
              <input
                name="capacidad"
                type="number"
                value={form.capacidad}
                onChange={handleChange}
                placeholder="Ej: 160"
                style={inputStyle}
                min="1"
              />
            </div>
            <div>
              <label style={labelStyle}>Modelo</label>
              <input
                name="modelo"
                value={form.modelo}
                onChange={handleChange}
                placeholder="Ej: Volvo B9R"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Estado */}
          <div>
            <label style={labelStyle}>Estado</label>
            <select name="estado" value={form.estado} onChange={handleChange} style={inputStyle}>
              <option value="activo">Activo</option>
              <option value="inactivo">Inactivo</option>
              <option value="mantenimiento">Mantenimiento</option>
            </select>
          </div>

          {/* Error */}
          {error && (
            <p style={{
              color: '#dc2626',
              fontWeight: '600',
              fontSize: '0.9rem',
              background: '#fef2f2',
              padding: '10px 14px',
              borderRadius: '8px',
            }}>
              ❌ {error}
            </p>
          )}

          {/* Botón */}
          <button
            onClick={handleSubmit}
            disabled={enviando}
            className="btn-primary"
            style={{
              padding: '13px',
              fontSize: '0.95rem',
              opacity: enviando ? 0.7 : 1,
              cursor: enviando ? 'not-allowed' : 'pointer',
            }}
          >
            {enviando ? 'Registrando...' : '✅ Registrar Bus'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default NuevoBusModal;