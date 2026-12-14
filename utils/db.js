const mongoose = require("mongoose");

// Base aislada de este proyecto. La URI no lleva usuario ni contraseña.
const urlDb = "mongodb://localhost:27017/prometeo_movies";

const connect = async () => {
  await mongoose.connect(urlDb);
  if (mongoose.connection.name !== "prometeo_movies") {
    throw new Error("La conexión no es la base prometeo_movies");
  }
  console.log("Conectado a la base de datos");
};

module.exports = { connect, urlDb };
