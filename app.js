const express = require('express');
const app = express();
const itemsRoutes = require('./routes/itemsRoutes');
const externalRoutes = require('./routes/externalRoutes'); // Debes crear este similar al de items

app.use(express.json());
app.use(express.static('public'));

// Rutas
app.use('/items', itemsRoutes);
app.use('/usuarios', require('./controllers/externalController').getUsuarios);

// Manejo de errores global para rutas no existentes
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
