import React, { useState } from 'react';
import BusMapModal from './BusMapModal';

function BusCard({ bus }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const ocupacion = bus.ocupacion_porcentaje ?? null;

  const getColorOcupacion = (porcentaje) => {
    if (porcentaje === null) return '#94a3b8';
    if (porcentaje >= 90) return '#ef4444';
    if (porcentaje >= 60) return '#f97316';
    return '#22c55e';
  };

  const getEstadoBadge = (estado) => {
    const colores = {
      activo: { bg: '#dbeafe', text: '#1d4ed8' },
      inactivo: { bg: '#fee2e2', text: '#b91c1c' },
      mantenimiento: { bg: '#fef9c3', text: '#a16207' },
    };
    return colores[estado] || colores.inactivo;
  };

  const badge = getEstadoBadge(bus.estado);
  const color = getColorOcupacion(ocupacion);

  return (
    <>
      <div
        onClick={() => setModalAbierto(true)}
        style={{
          background: 'white',
          borderRadius: '16px',
          padding: '20px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          borderTop: `4px solid ${color}`,
          cursor: 'pointer',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)';
        }}
      >
        {/* Encabezado */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1e293b' }}>
              {bus.codigo}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
              🪪 {bus.placa} · {bus.modelo || 'Sin modelo'}
            </p>
          </div>
          <span style={{
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: '700',
            backgroundColor: badge.bg,
            color: badge.text,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            {bus.estado}
          </span>
        </div>

        {/* Barra de ocupación */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '600' }}>
              Ocupación
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: '800', color }}>
              {ocupacion !== null ? `${ocupacion}%` : 'Sin reporte'}
            </span>
          </div>
          <div style={{ background: '#f1f5f9', borderRadius: '999px', height: '10px' }}>
            <div style={{
              width: `${ocupacion ?? 0}%`,
              height: '100%',
              borderRadius: '999px',
              backgroundColor: color,
              transition: 'width 0.5s ease',
            }} />
          </div>
        </div>

        {/* Info inferior */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '8px',
          paddingTop: '8px',
          borderTop: '1px solid #f1f5f9',
        }}>
          <div style={{
            background: '#f8fafc',
            borderRadius: '10px',
            padding: '10px',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '2px' }}>PASAJEROS</p>
            <p style={{ fontWeight: '800', color: '#1e293b', fontSize: '1rem' }}>
              {bus.cantidad_pasajeros ?? '—'}
              <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '500' }}>
                /{bus.capacidad}
              </span>
            </p>
          </div>
          <div style={{
            background: '#f8fafc',
            borderRadius: '10px',
            padding: '10px',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.7rem', color: '#94a3b8', marginBottom: '2px' }}>UBICACIÓN</p>
            <p style={{ fontWeight: '700', color: '#1e293b', fontSize: '0.78rem' }}>
              {bus.latitud
                ? `${Number(bus.latitud).toFixed(4)}, ${Number(bus.longitud).toFixed(4)}`
                : '—'}
            </p>
          </div>
        </div>

        {/* Hint */}
        <p style={{
          fontSize: '0.75rem',
          color: '#94a3b8',
          textAlign: 'center',
          marginTop: '-4px',
        }}>
          🗺️ Clic para ver en el mapa
        </p>
      </div>

      {/* Modal de ubicación */}
      {modalAbierto && (
        <BusMapModal
          bus={bus}
          onCerrar={() => setModalAbierto(false)}
        />
      )}
    </>
  );
}

export default BusCard;