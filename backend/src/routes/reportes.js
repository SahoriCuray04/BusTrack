const express = require("express");
const router = express.Router();
const {
  registrarReporte,
  ultimoEstado,
  historialBus,
} = require("../controllers/reportesController");

// POST /api/reportes → registrar un reporte
router.post("/", registrarReporte);

// GET /api/reportes/estado → último estado de cada bus
router.get("/estado", ultimoEstado);

// GET /api/reportes/historial/:id → historial de un bus
router.get("/historial/:id", historialBus);

module.exports = router;