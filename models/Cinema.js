const mongoose = require("mongoose");

const Schema = mongoose.Schema;

// E7: un cine y los títulos que emite. Sin default, distingo array vacío de campo ausente.
const cinemaSchema = new Schema(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    movies: { type: [String], default: undefined },
  },
  {
    timestamps: true,
  },
);

const Cinema = mongoose.model("Cinema", cinemaSchema);
module.exports = Cinema;
