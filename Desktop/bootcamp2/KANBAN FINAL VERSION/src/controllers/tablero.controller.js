const { models } = require('../models');

const Tablero = models.Tablero;

// ================= GET TABLEROS =================
exports.getTableros = async (req, res) => {
  try {
    const tableros = await Tablero.findAll({
      where: { usuarioId: req.usuario.id }
    });

    res.json(tableros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= CREAR TABLERO =================
exports.createTablero = async (req, res) => {
  try {
    const { nombre } = req.body;

    const tablero = await Tablero.create({
      nombre,
      usuarioId: req.usuario.id
    });

    res.status(201).json(tablero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ACTUALIZAR =================
exports.updateTablero = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;

    const tablero = await Tablero.findByPk(id);

    if (!tablero) {
      return res.status(404).json({ error: 'No existe' });
    }

    if (tablero.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    tablero.nombre = nombre;
    await tablero.save();

    res.json(tablero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ELIMINAR =================
exports.deleteTablero = async (req, res) => {
  try {
    const { id } = req.params;

    const tablero = await Tablero.findByPk(id);

    if (!tablero) {
      return res.status(404).json({ error: 'No existe' });
    }

    if (tablero.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: 'No autorizado' });
    }

    await tablero.destroy();

    res.json({ message: 'Eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};