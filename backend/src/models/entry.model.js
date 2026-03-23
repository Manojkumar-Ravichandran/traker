// src/models/entry.model.js
const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema(
  {
    userId: String,

    date: { type: Date, required: true },

    fromKm: { type: Number, required: true },
    toKm: { type: Number, default: null },

    petrol: { type: Number, default: 0 },
    otherExpenses: { type: Number, default: 0 },

    earning: { type: Number, default: 0 },
    totalHours: { type: Number, default: 0 },

    totalKm: { type: Number, default: 0 },
    profit: { type: Number, default: 0 },

    status: {
        type: String,
        enum: ["IN_PROGRESS", "COMPLETED"],
        default: "IN_PROGRESS"
    }
  },
//   { timestamps: true }
);

module.exports = mongoose.model("Entry", entrySchema);