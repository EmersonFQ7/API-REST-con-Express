const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../data/items.json');

// Función auxiliar para leer archivo
const readData = () => JSON.parse(fs.readFileSync(filePath, 'utf-8'));
// Función auxiliar para escribir archivo
const writeData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => {
    res.json(readData());
};

exports.getById = (req, res) => {
    const data = readData();
    const item = data.find(i => i.id === parseInt(req.params.id));
    if (!item) return res.status(404).json({ error: "Recurso no encontrado" });
    res.json(item);
};

exports.create = (req, res) => {
    const { nombre, descripcion } = req.body;
    if (!nombre || !descripcion) return res.status(400).json({ error: "Datos inválidos" });

    const data = readData();
    const newItem = { id: Date.now(), nombre, descripcion };
    data.push(newItem);
    writeData(data);
    res.status(201).json(newItem);
};

exports.update = (req, res) => {
    const data = readData();
    const index = data.findIndex(i => i.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: "Recurso no encontrado" });

    data[index] = { ...data[index], ...req.body };
    writeData(data);
    res.json(data[index]);
};

exports.delete = (req, res) => {
    let data = readData();
    const exists = data.some(i => i.id === parseInt(req.params.id));
    if (!exists) return res.status(404).json({ error: "Recurso no encontrado" });

    data = data.filter(i => i.id !== parseInt(req.params.id));
    writeData(data);
    res.json({ message: "Eliminado correctamente" });
};