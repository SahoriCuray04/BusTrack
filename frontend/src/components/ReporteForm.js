import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { listarBuses, registrarReporte } from '../api/client';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

function SelectorUbicacion({ onSeleccionar }) {
  useMapEvents({
    click(e) {
      onSeleccionar(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function ReporteForm({ onSuccess }) {
  const [buses, setBuses] = useState([]);
  const [form, setForm] = useState({
    bus_id: '',
    latitud: '',
    longitud: '',
    cantidad_pasajeros: '',
  });
  const [marcador, setMarcador] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    listarBuses().then((res) => setBuses(res.data.buses));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMapClick = (lat, lng) => {
    const latR = parseFloat(lat.toFixed(6));
    const lngR = parseFloat(lng.toFixed(6));
    setMarcador([latR, lngR]);
    setForm((prev) => ({ ...prev, latitud: latR, longitud: lngR }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setMensaje(null);
    setError(null);

    if (!form.bus_id || !form.latitud || !form.longitud || form.cantidad_pasajeros === '') {
      setError('Por favor completa todos los campos y selecciona una ubicación en el mapa');
      setEnviando(false);
      return;
    }

    try {
      await registrarReporte({
        bus_id: parseInt(form.bus_id),
        latitud: parseFloat(form.latitud),
        longitud: parseFloat(form.longitud),
        cantidad_pasajeros: parseInt(form.cantidad_pasajeros),
      });
      setMensaje('✅ Reporte registrado correctamente');
      setForm({ bus_id: '', latitud: '', longitud: '', cantidad_pasajeros: '' });
      setMarcador(null);

      // Cierra el modal luego de 1.5 segundos
      setTimeout(() => {
        if (onSuccess) onSuccess();
      }, 1500);

    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrar el reporte');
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '-8px' }}>
        Haz clic en el mapa para seleccionar la ubicación del bus
      </p>

      {/* Bus */}
      <div>
        <label style={labelStyle}>Bus</label>
        <select
          name="bus_id"
          value={form.bus_id}
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Selecciona un bus</option>
          {buses.map((bus) => (
            <option key={bus.id} value={bus.id}>
              {bus.codigo} — {bus.placa}
            </option>
          ))}
        </select>
      </div>

      {/* Mapa */}
      <div>
        <label style={labelStyle}>Ubicación en el mapa</label>
        <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1.5px solid #e2e8f0' }}>
          <MapContainer
            center={[-12.046374, -77.042793]}
            zoom={12}
            style={{ height: '260px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap"
            />
            <SelectorUbicacion onSeleccionar={handleMapClick} />
            {marcador && <Marker position={marcador} />}
          </MapContainer>
        </div>

        {marcador ? (
          <p style={{
            marginTop: '8px',
            fontSize: '0.82rem',
            color: '#2563eb',
            fontWeight: '600',
            background: '#eff6ff',
            padding: '8px 12px',
            borderRadius: '8px',
          }}>
            📍 Lat: {form.latitud} · Lng: {form.longitud}
          </p>
        ) : (
          <p style={{ marginTop: '8px', fontSize: '0.82rem', color: '#94a3b8' }}>
            Ninguna ubicación seleccionada aún
          </p>
        )}
      </div>

      {/* Pasajeros */}
      <div>
        <label style={labelStyle}>Cantidad de Pasajeros</label>
        <input
          type="number"
          name="cantidad_pasajeros"
          value={form.cantidad_pasajeros}
          onChange={handleChange}
          placeholder="Ej: 120"
          style={inputStyle}
          min="0"
        />
      </div>

      {/* Mensajes */}
      {mensaje && (
        <p style={{
          color: '#16a34a',
          fontWeight: '600',
          fontSize: '0.9rem',
          background: '#f0fdf4',
          padding: '10px 14px',
          borderRadius: '8px',
        }}>
          {mensaje}
        </p>
      )}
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
        {enviando ? 'Enviando...' : '📤 Registrar Reporte'}
      </button>
    </div>
  );
}

export default ReporteForm;