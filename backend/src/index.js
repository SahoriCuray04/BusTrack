const express = require("express");
const cors = require("cors");
require("dotenv").config();

const busesRoutes = require("./routes/buses");
const reportesRoutes = require("./routes/reportes");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use("/api/buses", busesRoutes);
app.use("/api/reportes", reportesRoutes);

app.get("/", (req, res) => {
  res.json({ mensaje: "🚌 BusTrack API corriendo correctamente" });
});

// Rutas base reales del Metropolitano de Lima
const RUTAS = {
  1: { lat: -12.046374, lng: -77.042793 }, // Estación Central
  2: { lat: -12.055623, lng: -77.047891 }, // Estación Javier Prado
  3: { lat: -12.061234, lng: -77.036781 }, // Estación Angamos
  4: { lat: -12.072345, lng: -77.043421 }, // Estación Benavides
};

// Límites del corredor del Metropolitano
const LIMITES = {
  latMin: -12.15,
  latMax: -11.97,
  lngMin: -77.12,
  lngMax: -76.98,
};

const simularMovimiento = async () => {
  try {
    const buses = await pool.query(
      `SELECT * FROM buses WHERE estado = 'activo'`
    );

    for (const bus of buses.rows) {
      const base = RUTAS[bus.id] || { lat: -12.046374, lng: -77.042793 };

      // Movimiento pequeño y controlado
      let nuevaLat = base.lat + (Math.random() - 0.5) * 0.004;
      let nuevaLng = base.lng + (Math.random() - 0.5) * 0.004;

      // Si se sale de los límites, regresa al centro
      if (nuevaLat < LIMITES.latMin || nuevaLat > LIMITES.latMax) {
        nuevaLat = base.lat;
      }
      if (nuevaLng < LIMITES.lngMin || nuevaLng > LIMITES.lngMax) {
        nuevaLng = base.lng;
      }

      const pasajeros = Math.floor(Math.random() * bus.capacidad);

      await pool.query(
        `INSERT INTO reportes (bus_id, latitud, longitud, cantidad_pasajeros)
         VALUES ($1, $2, $3, $4)`,
        [bus.id, nuevaLat, nuevaLng, pasajeros]
      );

      RUTAS[bus.id] = { lat: nuevaLat, lng: nuevaLng };
    }
  } catch (err) {
    console.error('Error en simulación:', err.message);
  }
};

setInterval(simularMovimiento, 30000);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});