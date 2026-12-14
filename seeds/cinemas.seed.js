const mongoose = require("mongoose");

const Cinema = require("../models/Cinema");
const { urlDb } = require("../utils/db");

// E7: datos aprobados. Cada título existe en la semilla de películas.
const cinemas = [
  {
    name: "Cine Avenida",
    city: "Madrid",
    movies: ["The Matrix", "Interestelar"],
  },
  {
    name: "Cine Bahía",
    city: "Valencia",
    movies: ["Buscando a Nemo", "Buscando a Dory"],
  },
];

const cinemaDocuments = cinemas.map((cinema) => new Cinema(cinema));

mongoose
  .connect(urlDb)
  .then(async () => {
    if (mongoose.connection.name !== "prometeo_movies") {
      throw new Error("La semilla solo puede ejecutarse en prometeo_movies");
    }
    const allCinemas = await Cinema.find();
    if (allCinemas.length) {
      await Cinema.collection.drop();
    }
  })
  .catch((err) => {
    console.log(`Error deleting data: ${err}`);
    process.exitCode = 1;
  })
  .then(async () => {
    if (process.exitCode) {
      return;
    }
    await Cinema.insertMany(cinemaDocuments);
    console.log("Cines cargados: 2");
  })
  .catch((err) => {
    console.log(`Error creating data: ${err}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
