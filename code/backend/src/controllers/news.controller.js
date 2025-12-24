import { NewsService } from "../services/news.service.js";
import { supabase } from "../config/supabase.js";

export const NewsController = {
  async getAll(req, res, next) {
    try {
      const data = await NewsService.getAll();
      res.json({
        success: true,
        data: data
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const data = await NewsService.getById(id);
      res.json({
        success: true,
        data: data
      });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const data = await NewsService.create(req.body);
      res.json({
        success: true,
        message: "News created",
        data: data
      });
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = await NewsService.update(id, req.body);
      res.json({
        success: true,
        message: "News updated",
        data: data
      });
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await NewsService.delete(id);
      res.json({
        success: true,
        message: "News deleted"
      });
    } catch (err) {
      next(err);
    }
  },

  async uploadImage(req, res, next) {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const fileName = `${Date.now()}-${file.originalname}`;

      const { data, error } = await supabase.storage
        .from("news-images")
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from("news-images")
        .getPublicUrl(fileName);

      res.json({ url: urlData.publicUrl });
    } catch (err) {
      next(err);
    }
  },

  async get3News(req, res, next) {
    try {
      const data = await NewsService.get3News();
      res.json({
        success: true,
        data: data
      });
    }
    catch (err) {
      next(err);
    }
  }
};
