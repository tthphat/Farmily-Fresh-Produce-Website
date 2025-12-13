export const NewsController = {
  async getAll(req, res, next) {
    try {
      res.json({
        success: true,
        data: []
      });
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      res.json({
        success: true,
        data: { id }
      });
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      res.json({
        success: true,
        message: "News created"
      });
    } catch (err) {
      next(err);
    }
  }
};
