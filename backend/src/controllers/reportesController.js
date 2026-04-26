const pool = require("../db");

// Registrar un reporte
const registrarReporte = async (req, res) => {
  const { bus_id, latitud, longitud, cantidad_pasajeros } = req.body;

  if (!bus_id || latitud === undefined || longitud === undefined || cantidad_pasajeros === undefined) {
    return res.status(400).json({
      error: "Todos los campos son obligatorios: bus_id, latitud, longitud, cantidad_pasajeros",
    });
  }

  try {
    // Verificar que el bus existe y obtener su capacidad
    const busResult = await pool.query(
      `SELECT * FROM buses WHERE id = $1`,
      [bus_id]
    );

    if (busResult.rows.length === 0) {
      return res.status(404).json({ error: "Bus no encontrado" });
    }

    const bus = busResult.rows[0];

    // Validar que no exceda la capacidad
    if (cantidad_pasajeros > bus.capacidad) {
      return res.status(400).json({
        error: `Capacidad excedida: el bus ${bus.codigo} tiene capacidad para ${bus.capacidad} pasajeros`,
      });
    }

    const resultado = await pool.query(
      `INSERT INTO reportes (bus_id, latitud, longitud, cantidad_pasajeros)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [bus_id, latitud, longitud, cantidad_pasajeros]
    );

    res.status(201).json({
      mensaje: "Reporte registrado correctamente",
      reporte: resultado.rows[0],
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Obtener el último estado de cada bus
const ultimoEstado = async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT 
        b.id,
        b.codigo,
        b.placa,
        b.capacidad,
        b.modelo,
        b.estado,
        r.latitud,
        r.longitud,
        r.cantidad_pasajeros,
        ROUND((r.cantidad_pasajeros::decimal / b.capacidad) * 100, 1) AS ocupacion_porcentaje,
        r.timestamp AS ultimo_reporte
      FROM buses b
      LEFT JOIN LATERAL (
        SELECT * FROM reportes
        WHERE bus_id = b.id
        ORDER BY timestamp DESC
        LIMIT 1
      ) r ON true
      ORDER BY b.fecha_registro DESC`
    );

    res.json({
      total: resultado.rows.length,
      buses: resultado.rows,
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Historial de reportes por bus (bonus)
const historialBus = async (req, res) => {
  const { id } = req.params;

  try {
    const busResult = await pool.query(`SELECT * FROM buses WHERE id = $1`, [id]);

    if (busResult.rows.length === 0) {
      return res.status(404).json({ error: "Bus no encontrado" });
    }

    const reportes = await pool.query(
      `SELECT * FROM reportes WHERE bus_id = $1 ORDER BY timestamp DESC`,
      [id]
    );

    res.json({
      bus: busResult.rows[0],
      total_reportes: reportes.rows.length,
      historial: reportes.rows,
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = { registrarReporte, ultimoEstado, historialBus };