const pool = require("../db");

// Crear un bus
const crearBus = async (req, res) => {
  const { codigo, placa, capacidad, modelo, estado } = req.body;

  // Validaciones básicas
  if (!codigo || !placa || !capacidad) {
    return res.status(400).json({
      error: "Los campos codigo, placa y capacidad son obligatorios",
    });
  }

  try {
    const resultado = await pool.query(
      `INSERT INTO buses (codigo, placa, capacidad, modelo, estado)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [codigo, placa, capacidad, modelo, estado || "activo"]
    );

    res.status(201).json({
      mensaje: "Bus creado correctamente",
      bus: resultado.rows[0],
    });
  } catch (error) {
    // Error si el codigo o placa ya existen
    if (error.code === "23505") {
      return res.status(400).json({
        error: "Ya existe un bus con ese código o placa",
      });
    }
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

// Listar todos los buses
const listarBuses = async (req, res) => {
  try {
    const resultado = await pool.query(
      `SELECT * FROM buses ORDER BY fecha_registro DESC`
    );

    res.json({
      total: resultado.rows.length,
      buses: resultado.rows,
    });
  } catch (error) {
    res.status(500).json({ error: "Error interno del servidor" });
  }
};

module.exports = { crearBus, listarBuses };