const mongoose = require("mongoose");

const kitschema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String, enum: ["kit", "notebook"], required: true },
    image_url: { type: String },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("kit", kitschema);
