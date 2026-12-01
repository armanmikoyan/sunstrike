import { Router } from "express";
import { completeUpload, getAsset, listAssets, requestUpload } from "./controller";

const router = Router();

router.get("/", listAssets);
router.post("/uploads", requestUpload);
router.post("/:id/complete", completeUpload);
router.get("/:id", getAsset);

export default router;
