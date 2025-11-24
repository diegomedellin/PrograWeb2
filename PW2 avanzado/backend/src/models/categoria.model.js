const mongoose = require("mongoose");

const categoriaSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    descripcion: String,
    imagen: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Categoria", categoriaSchema);
