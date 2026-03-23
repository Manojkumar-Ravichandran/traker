// src/repositories/entry.repository.js
const Entry = require("../models/entry.model");

exports.create = (data) => Entry.create(data);

exports.findAll = () => Entry.find().sort({ date: -1 });

exports.findById = (id) => Entry.findById(id);

exports.update = (id, data) =>
  Entry.findByIdAndUpdate(id, data, { new: true });

exports.remove = (id) => Entry.findByIdAndDelete(id);