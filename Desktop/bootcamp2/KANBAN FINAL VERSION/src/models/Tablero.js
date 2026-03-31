module.exports = (sequelize, DataTypes) => {
  const Tablero = sequelize.define('Tablero', {
    nombre: DataTypes.STRING
  });

  Tablero.associate = (models) => {
    Tablero.belongsTo(models.Usuario, { foreignKey: 'usuarioId' });
    Tablero.hasMany(models.Lista, { foreignKey: 'tableroId' });
  };

  return Tablero;
};