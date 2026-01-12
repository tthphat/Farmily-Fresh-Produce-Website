import { ProductService } from "../services/product.service.js";
import { RatingService } from "../services/rating.service.js";
import { supabase } from "../config/supabase.js";
import jwt from "jsonwebtoken";

export const ProductController = {
  async getAll(req, res, next) {
    try {
      const {
        ptypeId,
        keyword,
        minPrice,
        maxPrice,
        sort,
        page,
        limit,
        excludeCombo
      } = req.query;

      const products = await ProductService.search({
        ptypeId,
        keyword,
        minPrice,
        maxPrice,
        sort,
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 10,
        excludeCombo: excludeCombo === 'true'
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
      console.log("Updating product ID:", req.params.id);
      console.log("Update Payload:", req.body);
      const product = await ProductService.update(
        req.params.id,
        req.body
      );
      console.log("Update Result:", product);
      res.json(product);
    } catch (err) {
      console.error("Update Error:", err);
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

  async createCombo(req, res, next) {
    try {
      const combo = await ProductService.createCombo(req.body);
      res.status(201).json(combo);
    } catch (err) {
      next(err);
    }
  },

  async getRatingsByProduct(req, res, next) {
    try {
      const { id } = req.params;

      let isAdmin = false;
      let token = req.cookies?.access_token;

      // Fallback to Header if no cookie
      if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (token) {
        try {
          const decoded = jwt.verify(token, process.env.JWT_SECRET);
          if (decoded.role === "Admin") isAdmin = true;
        } catch (e) {
          // Token invalid, treat as guest
        }
      }

      const result = await ProductService.getRatingsForProduct(id, isAdmin);
      res.json(result);
    } catch (err) {
      next(err);
    }
  },

  async toggleRatingState(req, res, next) {
    try {
      const { ratingId } = req.params;
      const newState = await RatingService.toggleState(ratingId);
      res.json({ success: true, state: newState });
    } catch (err) {
      next(err);
    }
  },

  async rateProduct(req, res, next) {
    try {
      const { id } = req.params; // Product ID
      const { rating, comment, image } = req.body;
      const { userid } = req.user; // From verifyToken middleware

      const result = await RatingService.rateProduct(userid, id, rating, comment, image);
      res.json({ success: true, data: result });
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
        .from("product-images")
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from("product-images")
        .getPublicUrl(fileName);

      res.json({ url: urlData.publicUrl });
    } catch (err) {
      next(err);
    }
  },

  async uploadReviewImage(req, res, next) {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const fileName = `${Date.now()}-${file.originalname}`;

      const { data, error } = await supabase.storage
        .from("review-images")
        .upload(fileName, file.buffer, {
          contentType: file.mimetype,
        });

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from("review-images")
        .getPublicUrl(fileName);

      res.json({ url: urlData.publicUrl });
    } catch (err) {
      next(err);
    }
  },

  async getHighestRatedProducts(req, res, next) {
    try {
      const limit = parseInt(req.query.limit);
      const products = await ProductService.getHighestRatedProducts(limit);
      res.json({
        success: true,
        data: products,
      });
    }
    catch (error) {
      next(error);
    }
  },

  async getLimitedNewsProducts(req, res, next) {
    try {
      const limit = parseInt(req.query.limit);
      const products = await ProductService.getLimitedNewsProducts(limit);
      res.json({
        success: true,
        data: products,
      });
    }
    catch (error) {
      next(error);
    }
  },
};
