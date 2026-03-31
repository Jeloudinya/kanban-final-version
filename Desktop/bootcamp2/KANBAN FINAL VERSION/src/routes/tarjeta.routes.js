const express = require('express');
const router = express.Router();

const tarjetaController = require('../controllers/tarjeta.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/listas/:listaId/tarjetas', authMiddleware, tarjetaController.createTarjeta);
router.put('/tarjetas/:id', authMiddleware, tarjetaController.updateTarjeta);
router.delete('/tarjetas/:id', authMiddleware, tarjetaController.deleteTarjeta);

module.exports = router;