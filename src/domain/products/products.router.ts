import { Router } from "express";
import { getAllProducts } from "./products.controller";

const router = Router();

router.get("/", getAllProducts);

export default router;
