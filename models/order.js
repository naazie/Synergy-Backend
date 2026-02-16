const mongoose = require("mongoose");

const orderschema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    items: [
      {
        kit: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "kit",
          required: true,
        },
        quantity: { type: Number, required: true, default: 1 },
      },
    ],
    total_amount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "processing", "delivered", "cancelled"],
      default: "pending",
    },
    payment_status: { type: String, default: "unpaid" },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("order", orderschema);
