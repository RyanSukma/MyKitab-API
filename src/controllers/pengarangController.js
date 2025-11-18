import { PengarangModel } from "../models/pengarangModel.js";

export const PengarangController = {
  async create(req, res) {
    try {
      const { nama, biodata } = req.body;
      if (!nama) return res.status(400).json({ error: "nama required" });
      const item = await PengarangModel.create({ nama, biodata });
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message ?? String(err) });
    }
  },

  async getAll(req, res) {
    try {
      const items = await PengarangModel.getAll();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const item = await PengarangModel.getById(req.params.id);
      res.json(item);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const updated = await PengarangModel.update(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await PengarangModel.remove(req.params.id);
      res.json({ message: "Deleted successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
