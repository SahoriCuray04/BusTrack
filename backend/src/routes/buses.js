const express = require("express");
const router = express.Router();
const { crearBus, listarBuses } = require("../controllers/busesController");

// POST /api/buses → crear un bus
router.post("/", crearBus);

// GET /api/buses → listar todos los buses
router.get("/", listarBuses);

module.exports = router;