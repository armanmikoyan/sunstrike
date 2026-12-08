import { Router } from "express";
import { addFavorite, completeUpload, getAsset, listAssets, removeFavorite, requestUpload } from "./controller";

const router = Router();

router.get("/", listAssets);
router.post("/uploads", requestUpload);
router.post("/:id/complete", completeUpload);
router.put("/:id/favorite", addFavorite);
router.delete("/:id/favorite", removeFavorite);
router.get("/:id", getAsset);

export default router;
