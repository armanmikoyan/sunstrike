import { Router } from "express";
import { getEntries, getEntry } from "./controller";

const router = Router();

router.get("/", getEntries);
router.get("/:key", getEntry);

export default router;
