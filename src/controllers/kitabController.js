import { KitabModel } from "../models/kitabModel.js";

export const KitabController = {
  async create(req, res) {
    try {
      const { judul, pengarang_id, deskripsi } = req.body;
      if (!judul) return res.status(400).json({ error: "judul required" });
      const item = await KitabModel.create({ judul, pengarang_id, deskripsi });
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message ?? String(err) });
    }
  },

  async getAll(req, res) {
    try {
      const items = await KitabModel.getAll();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const item = await KitabModel.getById(req.params.id);
      res.json(item);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const updated = await KitabModel.update(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await KitabModel.remove(req.params.id);
      res.json({ message: "Deleted successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
