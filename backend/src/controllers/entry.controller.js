// src/controllers/entry.controller.js
const service = require("../services/entry.service");

exports.create = async (req, res) => {
  try {
    const data = await service.createEntry(req.body);
    res.status(201).json({ message: "Entry created successfully", data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const data = await service.getEntries();
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const data = await service.getEntryById(req.params.id);
    if (!data) return res.status(404).json({ message: "Entry not found" });
    res.json({ data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const data = await service.updateEntry(req.params.id, req.body);
    res.json({ message: "Entry updated successfully", data });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await service.deleteEntry(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};