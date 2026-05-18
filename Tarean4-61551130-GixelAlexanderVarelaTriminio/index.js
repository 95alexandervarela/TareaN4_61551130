
// Tarea #4 - Evento de la Carrera
// Ejemplo backend usando Node.js + Express.js
// Gixel Alexander Varela


// Importar Express para crear un servidor web.
const express = require("express");


const app = express();

// Definir el puerto donde va a correr el servidor.
const PORT = 3000;

// Middleware para permitir recibir y enviar datos en formato JSON.
app.use(express.json());

// Ruta principal de prueba.
// URL: http://localhost:3000
app.get("/", (req, res) => {
  res.send("Servidor Express funcionando correctamente.");
});


const productos = [
  {
    id: 1,
    nombre: "Teclado",
    categoria: "Periférico",
    precio: 450
  },
  {
    id: 2,
    nombre: "Mouse",
    categoria: "Periférico",
    precio: 250
  },
  {
    id: 3,
    nombre: "Monitor",
    categoria: "Pantalla",
    precio: 3500
  }
];

// Ruta para consultar todos los productos.
// URL: http://localhost:3000/productos
app.get("/productos", (req, res) => {
  res.json(productos);
});

// Ruta para consultar un producto por ID.
// Ejemplo: http://localhost:3000/productos/1
app.get("/productos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  // Buscar el producto que tenga el ID enviado en la URL.
  const productoEncontrado = productos.find((producto) => producto.id === id);

  // Si no existe, devolver error 404.
  if (!productoEncontrado) {
    return res.status(404).json({
      mensaje: "Producto no encontrado."
    });
  }

 
  res.json(productoEncontrado);
});


app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
