module.exports = (sequelize, DataTypes) => {
  const Tarjeta = sequelize.define('Tarjeta', {
    titulo: DataTypes.STRING,
    descripcion: DataTypes.TEXT
  });

  Tarjeta.associate = (models) => {
    Tarjeta.belongsTo(models.Lista, { foreignKey: 'listaId' });
  };

  return Tarjeta;
};