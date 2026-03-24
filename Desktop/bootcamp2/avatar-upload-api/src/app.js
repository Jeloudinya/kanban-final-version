const express = require('express');
const fileUpload = require('express-fileupload');

const uploadRoutes = require('./routes/upload.routes');

const app = express();

// Middleware
app.use(express.json());
app.use(fileUpload());

// Rutas
app.use('/upload', uploadRoutes);

// Servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});