import React, { useEffect, useState } from 'react';
import BusCard from './BusCard';
import ReporteForm from './ReporteForm';
import NuevoBusModal from './NuevoBusModal';
import { obtenerEstado } from '../api/client';
import './components.css';

function BusList() {
  const [buses, setBuses] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [filtro, setFiltro] = useState('todos');
  const [busqueda, setBusqueda] = useState('');
  const [modalReporte, setModalReporte] = useState(false);
  const [modalNuevoBus, setModalNuevoBus] = useState(false);

  const cargarBuses = async () => {
    try {
      setCargando(true);
      const res = await obtenerEstado();
      setBuses(res.data.buses);
      setError(null);
    } catch (err) {
      setError('Error al cargar los buses');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarBuses();
    const intervalo = setInterval(cargarBuses, 30000);
    return () => clearInterval(intervalo);
  }, []);

  const busesFiltrados = buses
    .filter((bus) => {
      if (filtro === 'llenos') return bus.ocupacion_porcentaje >= 90;
      if (filtro === 'activos') return bus.estado === 'activo';
      if (filtro === 'mantenimiento') return bus.estado === 'mantenimiento';
      return true;
    })
    .filter((bus) => {
      if (!busqueda) return true;
      const q = busqueda.toLowerCase();
      return (
        bus.codigo.toLowerCase().includes(q) ||
        bus.placa.toLowerCase().includes(q) ||
        (bus.modelo && bus.modelo.toLowerCase().includes(q))
      );
    });

  return (
    <div>
      {/* Encabezado */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#1e293b' }}>
            <span className="bus-icon">🚌</span>{' '}
            Estado de la Flota
            <span style={{ fontSize: '0.9rem', fontWeight: '500', color: '#94a3b8', marginLeft: '8px' }}>
              ({buses.length} buses)
            </span>
          </h2>
          <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
            Se actualiza automáticamente cada 8 segundos
          </p>
        </div>

        {/* Botones */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={cargarBuses}>
            🔄 Actualizar
          </button>
          <button className="btn-primary" onClick={() => setModalNuevoBus(true)}>
            🚌 Nuevo Bus
          </button>
          <button className="btn-primary" onClick={() => setModalReporte(true)}>
            ➕ Nuevo Reporte
          </button>
        </div>
      </div>

      {/* Buscador y filtros */}
      <div style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '20px',
        flexWrap: 'wrap',
        alignItems: 'center',
      }}>
        {/* Buscador */}
        <div style={{ position: 'relative', flex: '1', minWidth: '200px' }}>
          <span style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '0.9rem',
          }}>
            🔍
          </span>
          <input
            type="text"
            placeholder="Buscar por código, placa o modelo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{
              width: '100%',
              padding: '9px 14px 9px 36px',
              borderRadius: '10px',
              border: '1.5px solid #e2e8f0',
              fontSize: '0.88rem',
              outline: 'none',
              background: 'white',
            }}
          />
          {busqueda && (
            <button
              onClick={() => setBusqueda('')}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#94a3b8',
                fontSize: '1rem',
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['todos', 'activos', 'llenos', 'mantenimiento'].map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`filtro-btn ${filtro === f ? 'activo' : ''}`}
            >
              {f === 'todos' && '🚌 '}
              {f === 'activos' && '✅ '}
              {f === 'llenos' && '🔴 '}
              {f === 'mantenimiento' && '🔧 '}
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Contenido */}
      {cargando && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
          <span className="bus-icon" style={{ fontSize: '2rem' }}>🚌</span>
          <p style={{ marginTop: '12px', fontWeight: '600' }}>Cargando flota...</p>
        </div>
      )}

      {error && (
        <p style={{
          color: '#dc2626',
          background: '#fef2f2',
          padding: '12px 16px',
          borderRadius: '10px',
          fontWeight: '600',
        }}>
          ❌ {error}
        </p>
      )}

      {!cargando && busesFiltrados.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
          <p style={{ fontSize: '2rem' }}>🔍</p>
          <p style={{ fontWeight: '600', marginTop: '8px' }}>
            {busqueda ? `No se encontraron buses con "${busqueda}"` : 'No hay buses con ese filtro.'}
          </p>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '16px',
      }}>
        {busesFiltrados.map((bus) => (
          <BusCard key={bus.id} bus={bus} />
        ))}
      </div>

      {/* Modal nuevo reporte */}
      {modalReporte && (
        <div className="modal-overlay" onClick={() => setModalReporte(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#1e293b' }}>
                📋 Registrar Reporte
              </h2>
              <button
                onClick={() => setModalReporte(false)}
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
            <ReporteForm
              onSuccess={() => {
                setModalReporte(false);
                cargarBuses();
              }}
            />
          </div>
        </div>
      )}

      {/* Modal nuevo bus */}
      {modalNuevoBus && (
        <NuevoBusModal
          onCerrar={() => setModalNuevoBus(false)}
          onSuccess={() => {
            setModalNuevoBus(false);
            cargarBuses();
          }}
        />
      )}
    </div>
  );
}

export default BusList;