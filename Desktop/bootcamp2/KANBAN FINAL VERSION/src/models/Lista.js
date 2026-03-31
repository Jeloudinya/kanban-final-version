module.exports = (sequelize, DataTypes) => {
  const Lista = sequelize.define('Lista', {
    nombre: DataTypes.STRING
  });

  Lista.associate = (models) => {
    Lista.belongsTo(models.Tablero, { foreignKey: 'tableroId' });
    Lista.hasMany(models.Tarjeta, { foreignKey: 'listaId' });
  };

  return Lista;
};