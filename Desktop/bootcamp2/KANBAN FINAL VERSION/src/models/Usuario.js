module.exports = (sequelize, DataTypes) => {
  const Usuario = sequelize.define('Usuario', {
    email: DataTypes.STRING,
    password: DataTypes.STRING
  });

  Usuario.associate = (models) => {
    Usuario.hasMany(models.Tablero, { foreignKey: 'usuarioId' });
  };

  return Usuario;
};