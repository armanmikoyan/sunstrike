import { Router } from "express";
import {
  createGeneration,
  deleteGeneration,
  getGeneration,
  getGenerationForAsset,
  listGenerations,
} from "./controller";

const router = Router();

router.post("/", createGeneration);
router.get("/", listGenerations);
router.get("/by-asset/:assetId", getGenerationForAsset);
router.delete("/:id", deleteGeneration);
router.get("/:id", getGeneration);

export default router;
