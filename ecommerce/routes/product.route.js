import express from "express";
import { getProducts, addProduct } from "../controllers/product.controller.js";

const router = express.Router();

router.get("/product", getProducts);
router.post("/", addProduct);

export default router;