const mongoose = require("mongoose");

const Movie = require("../models/Movie");
const { urlDb } = require("../utils/db");

// A3: las seis películas del temario, sin cambiar títulos ni años.
const movies = [
  {
    title: "The Matrix",
    director: "Hermanas Wachowski",
    year: 1999,
    genre: "Acción",
  },
  {
    title: "The Matrix Reloaded",
    director: "Hermanas Wachowski",
    year: 2003,
    genre: "Acción",
  },
  {
    title: "Buscando a Nemo",
    director: "Andrew Stanton",
    year: 2003,
    genre: "Animación",
  },
  {
    title: "Buscando a Dory",
    director: "Andrew Stanton",
    year: 2016,
    genre: "Animación",
  },
  {
    title: "Interestelar",
    director: "Christopher Nolan",
    year: 2014,
    genre: "Ciencia ficción",
  },
  {
    title: "50 primeras citas",
    director: "Peter Segal",
    year: 2004,
    genre: "Comedia romántica",
  },
];

const movieDocuments = movies.map((movie) => new Movie(movie));

mongoose
  .connect(urlDb)
  .then(async () => {
    if (mongoose.connection.name !== "prometeo_movies") {
      throw new Error("La semilla solo puede ejecutarse en prometeo_movies");
    }
    const allMovies = await Movie.find();
    if (allMovies.length) {
      await Movie.collection.drop();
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
    await Movie.insertMany(movieDocuments);
    console.log("Peliculas cargadas: 6");
  })
  .catch((err) => {
    console.log(`Error creating data: ${err}`);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
