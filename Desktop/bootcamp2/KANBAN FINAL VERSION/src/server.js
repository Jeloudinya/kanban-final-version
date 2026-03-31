const app = require('./app');
const { sequelize } = require('./models');

sequelize.sync({ force: true }).then(() => {
  app.listen(3000, () => console.log('Servidor corriendo 🔥'));
});