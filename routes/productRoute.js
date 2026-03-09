import { Router } from "express";

const router = Router();

import { getProduct, addProduct } from "../controllers/productCtrl.js";

/**
 * @openapi
 * /produits:
 *   get:
 *      summary: Récupère tous les produits de la base MySQL
 *      responses:
 *        200:
 *          description: Liste des produits récupérée avec succès
 */

router.get("/", getProduct);
router.get("/create", addProduct);

export default router;
