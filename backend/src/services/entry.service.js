// src/services/entry.service.js
const repo = require("../repositories/entry.repository");
const { calculateEntry } = require("../utils/calculate");

exports.createEntry = async (data) => {
  if (!data.date || data.fromKm == null) {
    throw new Error("date and fromKm are required");
  }

  const calculations = calculateEntry(data);
  const status = data.toKm != null ? "COMPLETED" : "IN_PROGRESS";

  return repo.create({ ...data, ...calculations, status });
};

exports.getEntries = async () => {
  return repo.findAll();
};

exports.getEntryById = async (id) => {
  return repo.findById(id);
};

exports.updateEntry = async (id, newData) => {
  const existing = await repo.findById(id);

  if (!existing) {
    throw new Error("Entry not found");
  }

  // merge old + new
  const mergedData = {
    ...existing.toObject(),
    ...newData,
  };

  // recalculate
  const calculations = calculateEntry(mergedData);
  const status = mergedData.toKm != null ? "COMPLETED" : "IN_PROGRESS";

  return repo.update(id, {
    ...mergedData,
    ...calculations,
    status,
  });
};

exports.deleteEntry = async (id) => {
  return repo.remove(id);
};