const mongoose = require("mongoose");

const findingSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    component: { type: String, required: true },
    evidence: { type: String, required: true },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High"],
      required: true
    },
    wcag: { type: String, required: true },
    status: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Finding", findingSchema);