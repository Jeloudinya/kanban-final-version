const express = require('express');
const router = express.Router();

const tableroController = require('../controllers/tablero.controller');
const authMiddleware = require('../middleware/auth.middleware');

// TODAS protegidas
router.get('/', authMiddleware, tableroController.getTableros);
router.post('/', authMiddleware, tableroController.createTablero);
router.put('/:id', authMiddleware, tableroController.updateTablero);
router.delete('/:id', authMiddleware, tableroController.deleteTablero);

module.exports = router;