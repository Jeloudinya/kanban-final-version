const { models } = require('../models');

const Tarjeta = models.Tarjeta;

// ================= CREAR =================
exports.createTarjeta = async (req, res) => {
  try {
    const { listaId } = req.params;
    const { titulo, descripcion } = req.body;

    const tarjeta = await Tarjeta.create({
      titulo,
      descripcion,
      listaId
    });

    res.status(201).json(tarjeta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ACTUALIZAR =================
exports.updateTarjeta = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion } = req.body;

    const tarjeta = await Tarjeta.findByPk(id);

    if (!tarjeta) {
      return res.status(404).json({ error: 'No existe' });
    }

    tarjeta.titulo = titulo;
    tarjeta.descripcion = descripcion;

    await tarjeta.save();

    res.json(tarjeta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ELIMINAR =================
exports.deleteTarjeta = async (req, res) => {
  try {
    const { id } = req.params;

    const tarjeta = await Tarjeta.findByPk(id);

    if (!tarjeta) {
      return res.status(404).json({ error: 'No existe' });
    }

    await tarjeta.destroy();

    res.json({ message: 'Tarjeta eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};