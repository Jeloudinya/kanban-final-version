const express = require('express');
const path = require('path');

const router = express.Router();

router.post('/avatar/:userId', (req, res) => {
  if (!req.files || !req.files.avatar) {
    return res.status(400).json({
      error: 'No se ha enviado ningún archivo'
    });
  }

  const avatar = req.files.avatar;
  const userId = req.params.userId;

  const extension = avatar.name.split('.').pop().toLowerCase();

  const extensionesPermitidas = ['png', 'jpg', 'jpeg', 'gif'];

  if (!extensionesPermitidas.includes(extension)) {
    return res.status(400).json({
      error: 'Extensión no permitida'
    });
  }

  const nombreFinal = `${userId}.${extension}`;
  const rutaDestino = path.join(__dirname, '../../uploads/avatars', nombreFinal);

  avatar.mv(rutaDestino, (err) => {
    if (err) {
      return res.status(500).json({
        error: 'Error al guardar el archivo'
      });
    }

    res.json({
      mensaje: 'Avatar subido exitosamente!',
      archivo: nombreFinal
    });
  });
});

module.exports = router;