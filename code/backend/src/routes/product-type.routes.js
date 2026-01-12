
import express from "express";
import { ProductTypeController } from "../controllers/product-type.controller.js";

const router = express.Router();

router.get("/", ProductTypeController.getAll);

export default router;
