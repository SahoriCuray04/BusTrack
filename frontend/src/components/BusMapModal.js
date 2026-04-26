import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Icono personalizado de bus
const busIcon = new L.DivIcon({
  html: `<div style="
    font-size: 28px;
    filter: drop-shadow(2px 2px 4px rgba(0,0,0,0.3));
    animation: bounce 1s ease-in-out infinite;
  ">🚌</div>`,
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  popupAnchor: [0, -20],
});

function BusMapModal({ bus, onCerrar }) {
  if (!bus) return null;

  const tieneUbicacion = bus.latitud && bus.longitud;
  const posicion = tieneUbicacion
    ? [parseFloat(bus.latitud), parseFloat(bus.longitud)]
    : [-12.046374, -77.042793];

  const getColorOcupacion = (p) => {
    if (p === null) return '#94a3b8';
    if (p >= 90) return '#ef4444';
    if (p >= 60) return '#f97316';
    return '#22c55e';
  };

  const color = getColorOcupacion(bus.ocupacion_porcentaje);

  return (
    <div
      className="modal-overlay"
      onClick={onCerrar}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px' }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e293b' }}>
              🚌 {bus.codigo}
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
              {bus.placa} · {bus.modelo || 'Sin modelo'}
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

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          marginBottom: '16px',
        }}>
          {[
            { label: 'OCUPACIÓN', valor: bus.ocupacion_porcentaje !== null ? `${bus.ocupacion_porcentaje}%` : '—', color },
            { label: 'PASAJEROS', valor: `${bus.cantidad_pasajeros ?? '—'} / ${bus.capacidad}`, color: '#1e293b' },
            { label: 'ESTADO', valor: bus.estado, color: '#2563eb' },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: '#f8fafc',
              borderRadius: '10px',
              padding: '12px',
              textAlign: 'center',
            }}>
              <p style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: '700', marginBottom: '4px' }}>
                {stat.label}
              </p>
              <p style={{ fontWeight: '800', color: stat.color, fontSize: '1rem' }}>
                {stat.valor}
              </p>
            </div>
          ))}
        </div>

        {/* Mapa */}
        {tieneUbicacion ? (
          <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1.5px solid #e2e8f0' }}>
            <MapContainer
              center={posicion}
              zoom={15}
              style={{ height: '300px', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="© OpenStreetMap"
              />
              <Marker position={posicion} icon={busIcon}>
                <Popup>
                  <strong>{bus.codigo}</strong><br />
                  {bus.placa}<br />
                  Pasajeros: {bus.cantidad_pasajeros} / {bus.capacidad}
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        ) : (
          <div style={{
            background: '#f8fafc',
            borderRadius: '12px',
            padding: '40px',
            textAlign: 'center',
            color: '#94a3b8',
          }}>
            <p style={{ fontSize: '2rem' }}>📍</p>
            <p style={{ fontWeight: '600', marginTop: '8px' }}>Sin ubicación registrada aún</p>
          </div>
        )}

        {/* Última actualización */}
        {bus.ultimo_reporte && (
          <p style={{
            fontSize: '0.78rem',
            color: '#94a3b8',
            marginTop: '10px',
            textAlign: 'right',
          }}>
            Última actualización: {new Date(bus.ultimo_reporte).toLocaleString('es-PE')}
          </p>
        )}
      </div>
    </div>
  );
}

export default BusMapModal;