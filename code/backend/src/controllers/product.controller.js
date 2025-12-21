import { ProductService } from "../services/product.service.js";

export const ProductController = {
    async getAll(req, res, next) {
        try {
        const {
            ptypeId,
            keyword,
            minPrice,
            maxPrice,
            sort,
        } = req.query;

        const products = await ProductService.search({
            ptypeId,
            keyword,
            minPrice,
            maxPrice,
            sort,
        });

        res.json(products);
        } catch (err) {
        next(err);
        }
    },

  async getById(req, res, next) {
    try {
      const product = await ProductService.getById(req.params.id);
      res.json(product);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const product = await ProductService.create(req.body);
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const product = await ProductService.update(
        req.params.id,
        req.body
      );
      res.json(product);
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const result = await ProductService.delete(req.params.id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async getCombos(req, res, next) {
    try {
      const combos = await ProductService.getCombos();
      res.json(combos);
    } catch (err) {
      next(err);
    }
  },

  async getRatingsByProduct(req, res, next) {
    try {
      const { id } = req.params;
      const result = await ProductService.getRatingsForProduct(id);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },
};
