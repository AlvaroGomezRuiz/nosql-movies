const express = require("express");

const { connect } = require("./utils/db");
const movieRoutes = require("./routes/movie.routes");

const PORT = 3000;
const HOST = "127.0.0.1";

// E5: un CastError o un ValidationError son datos malos. Un 500 no cuenta el fallo interno.
const respuestaDeError = (error) => {
  if (error.type === "entity.parse.failed" || error instanceof SyntaxError) {
    return { status: 400, body: "El cuerpo no es un JSON válido" };
  }
  if (error.name === "CastError" || error.name === "ValidationError") {
    return { status: 400, body: "Datos no válidos" };
  }
  const status = error.status || 500;
  if (status >= 500) {
    return { status: 500, body: "Unexpected error" };
  }
  return { status, body: error.message };
};

const server = express();

// E2 y E3: sin esto el cuerpo JSON no llega a req.body.
server.use(express.json());
server.use(express.urlencoded({ extended: false }));

// E1: las rutas de películas viven en movie.routes.js.
server.use("/movies", movieRoutes);

server.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

server.use((error, req, res, next) => {
  const respuesta = respuestaDeError(error);
  return res.status(respuesta.status).json(respuesta.body);
});

if (require.main === module) {
  // Espero a la base y escucho solo en local, para no abrir la API en la red.
  connect()
    .then(() => {
      server.listen(PORT, HOST, () => {
        console.log(`Server running in http://${HOST}:${PORT}`);
      });
    })
    .catch(() => {
      console.log("Error to connect with db");
      process.exitCode = 1;
    });
}

module.exports = { respuestaDeError };
