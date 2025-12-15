/*
 * Servidor principal (index.js)
 *
 * Configura y arranca el servidor Express.
 */

const express = require('express');
const routes = require('./routes');

const app = express();
app.use(express.json());
app.use('/', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
