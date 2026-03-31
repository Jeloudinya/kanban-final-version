const express = require('express');
const router = express.Router();

const listaController = require('../controllers/lista.controller');
const authMiddleware = require('../middleware/auth.middleware');

// rutas
router.post('/tableros/:tableroId/listas', authMiddleware, listaController.createLista);
router.put('/listas/:id', authMiddleware, listaController.updateLista);
router.delete('/listas/:id', authMiddleware, listaController.deleteLista);

module.exports = router;