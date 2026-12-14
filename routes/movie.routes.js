const express = require("express");

const Movie = require("../models/Movie");

const router = express.Router();

const errorDe = (mensaje) => {
  const error = new Error(mensaje);
  error.status = 400;
  return error;
};

// Un ObjectId son 24 hexadecimales. Uno más corto puede colar en isValid y no es el id de Mongo.
const esObjectId = (id) => /^[a-fA-F0-9]{24}$/.test(id);

const exigirId = (id) => {
  if (!esObjectId(id)) {
    throw errorDe("El id no es válido");
  }
};

const exigirCuerpo = (body) => {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw errorDe("El cuerpo no es válido");
  }
};

const texto = (valor) => {
  if (typeof valor !== "string" || valor.trim() === "") {
    throw errorDe("Datos no válidos");
  }
  return valor;
};

const anio = (valor) => {
  if (valor === undefined) {
    return undefined;
  }
  if (valor === null) {
    return null;
  }
  let numero = valor;
  if (typeof valor === "string") {
    if (valor.trim() === "") {
      throw errorDe("El año tiene que ser un número");
    }
    numero = Number(valor.trim());
  }
  if (typeof numero !== "number" || !Number.isFinite(numero)) {
    throw errorDe("El año tiene que ser un número");
  }
  return numero;
};

const movieFromBody = (body) => {
  exigirCuerpo(body);
  const movie = {
    title: texto(body.title),
    director: texto(body.director),
    genre: texto(body.genre),
  };
  // Si el año no viene, no lo guardo: así no es lo mismo que null o que 0.
  if (body.year !== undefined) {
    movie.year = anio(body.year);
  }
  return movie;
};

// A4
router.get("/", async (req, res, next) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    return next(error);
  }
});

// A5: un id mal formado es 400. Uno válido que no está en la base es 404.
router.get("/id/:id", async (req, res, next) => {
  try {
    exigirId(req.params.id);
    const movie = await Movie.findById(req.params.id);
    if (movie) {
      return res.status(200).json(movie);
    }
    return res.status(404).json("No movie found by this id");
  } catch (error) {
    return next(error);
  }
});

// A6
router.get("/title/:title", async (req, res, next) => {
  try {
    const movieByTitle = await Movie.find({ title: req.params.title });
    return res.status(200).json(movieByTitle);
  } catch (error) {
    return next(error);
  }
});

// A7
router.get("/genre/:genre", async (req, res, next) => {
  try {
    const movieByGenre = await Movie.find({ genre: req.params.genre });
    return res.status(200).json(movieByGenre);
  } catch (error) {
    return next(error);
  }
});

// A8: la ruta trae el año como texto. Lo paso a número para que $gt compare años.
router.get("/year/:year", async (req, res, next) => {
  try {
    const textoAnio = req.params.year.trim();
    const year = Number(textoAnio);
    if (textoAnio === "" || !Number.isFinite(year)) {
      return next(errorDe("El año tiene que ser un número"));
    }
    const movieByYear = await Movie.find({ year: { $gt: year } });
    return res.status(200).json(movieByYear);
  } catch (error) {
    return next(error);
  }
});

// E2
router.post("/create", async (req, res, next) => {
  try {
    const createdMovie = await new Movie(movieFromBody(req.body)).save();
    return res.status(201).json(createdMovie);
  } catch (error) {
    return next(error);
  }
});

// E3: la respuesta es la película de antes del cambio.
router.put("/edit/:id", async (req, res, next) => {
  try {
    exigirId(req.params.id);
    const previous = await Movie.findByIdAndUpdate(
      req.params.id,
      movieFromBody(req.body),
      { runValidators: true },
    );
    if (!previous) {
      const error = new Error("No movie found by this id");
      error.status = 404;
      return next(error);
    }
    return res.status(200).json(previous);
  } catch (error) {
    return next(error);
  }
});

// E4: el método es DELETE, así que no intercepta los GET de title, genre ni year.
router.delete("/:id", async (req, res, next) => {
  try {
    exigirId(req.params.id);
    const deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) {
      const error = new Error("No movie found by this id");
      error.status = 404;
      return next(error);
    }
    return res.status(200).json("Movie deleted");
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
