const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const models = {};

models.Usuario = require('./Usuario')(sequelize, DataTypes);
models.Tablero = require('./Tablero')(sequelize, DataTypes);
models.Lista = require('./Lista')(sequelize, DataTypes);
models.Tarjeta = require('./Tarjeta')(sequelize, DataTypes);

// relaciones
Object.keys(models).forEach(model => {
  if (models[model].associate) {
    models[model].associate(models);
  }
});

module.exports = { sequelize, models };