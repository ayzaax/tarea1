// Importa el módulo express para crear el servidor
const express = require('express'); 

// Crea una instancia de la aplicación Express
const app = express();

// Define el puerto donde correrá el servidor
const port = 5000;

// Middleware para parsear JSON en las peticiones
app.use(express.json());

// Inicia el servidor y escucha en el puerto especificado
app.listen(port, () =>{
    console.log(`Api running at http://localhost:${port}`);
});

app.post('/raiz', (req, res) => {
    const {numero} = req.body; // extrae el número del cuerpo de la solicitud
    const num = Number(numero); // convierte el número a tipo Number

    if (!num || isNaN(num)) { // verifica si el número es válido
        return res.status(400).json({ error: 'Número inválido' }); // responde con un error si el número no es válido
    }

    if (num < 0) { // Verifica si el número es negativo
        return res.status(400).json({ error: 'Número no puede ser negativo' }); // responde con un error si el número es negativo
    }

    const raiz = Math.sqrt(num); // calcula la raíz cuadrada del número

    res.status(200).json({ 
        numero: num,
        raizCuadrada: raiz,
        mensaje: `La raíz cuadrada de ${num} es ${raiz}`
     }); // responde con la raíz cuadrada calculada
});


