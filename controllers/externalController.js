const axios = require('axios');

exports.getUsuarios = async (req, res) => {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        let usuarios = response.data;

        // 1. Transformación: Solo nombre y email
        let resultado = usuarios.map(u => ({
            nombre: u.name,
            email: u.email,
            ciudad: u.address.city
        }));

        // 2. Filtrado: Por ciudad (opcional mediante query param ?ciudad=...)
        const { ciudad } = req.query;
        if (ciudad) {
            resultado = resultado.filter(u => u.ciudad.toLowerCase() === ciudad.toLowerCase());
        }

        res.json(resultado);
    } catch (error) {
        res.status(500).json({ error: "Error al consumir la API externa" });
    }
};