import { Router } from "express";
import { addFavorite, listFavoriteIds, listFavorites, removeFavorite } from "./controller";

const router = Router();

router.get("/", listFavorites);
router.get("/ids", listFavoriteIds);
router.put("/:id", addFavorite);
router.delete("/:id", removeFavorite);

export default router;
