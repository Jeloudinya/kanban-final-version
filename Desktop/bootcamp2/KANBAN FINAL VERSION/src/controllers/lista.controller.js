const { models } = require('../models');

const Lista = models.Lista;

// ================= CREAR LISTA =================
exports.createLista = async (req, res) => {
  try {
    const { tableroId } = req.params;
    const { nombre } = req.body;

    const lista = await Lista.create({
      nombre,
      tableroId
    });

    res.status(201).json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ACTUALIZAR =================
exports.updateLista = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;

    const lista = await Lista.findByPk(id);

    if (!lista) {
      return res.status(404).json({ error: 'No existe' });
    }

    lista.nombre = nombre;
    await lista.save();

    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ================= ELIMINAR =================
exports.deleteLista = async (req, res) => {
  try {
    const { id } = req.params;

    const lista = await Lista.findByPk(id);

    if (!lista) {
      return res.status(404).json({ error: 'No existe' });
    }

    await lista.destroy();

    res.json({ message: 'Lista eliminada' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};