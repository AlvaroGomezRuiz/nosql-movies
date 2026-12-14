const mongoose = require("mongoose");

const Schema = mongoose.Schema;

// A2: molde de cada película. El año puede no venir.
const movieSchema = new Schema(
  {
    title: { type: String, required: true },
    director: { type: String, required: true },
    year: { type: Number },
    genre: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

const Movie = mongoose.model("Movie", movieSchema);
module.exports = Movie;
