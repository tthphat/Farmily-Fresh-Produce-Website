
import { NewsRepository } from "../repositories/news.repository.js";

export const NewsService = {
  async getAll() {
    return await NewsRepository.getAllNews();
  },

  async getById(id) {
    return await NewsRepository.getNewsById(id);
  },

  async create(payload) {
    const news = {
      newstitle: payload.title,
      newsauthor: payload.author || "Farmily",
      newsimage: payload.image,
      newscontent: payload.content
    }
    return await NewsRepository.createNews(news);
  },

  async update(id, payload) {
    const updates = {};
    if (payload.title) updates.newstitle = payload.title;
    if (payload.author) updates.newsauthor = payload.author || "Farmily";
    if (payload.image) updates.newsimage = payload.image;
    if (payload.content) updates.newscontent = payload.content;

    return await NewsRepository.updateNews(id, updates);
  },

  async delete(id) {
    return await NewsRepository.deleteNews(id);
  },

  async get3News() {
    return await NewsRepository.get3News();
  }
};