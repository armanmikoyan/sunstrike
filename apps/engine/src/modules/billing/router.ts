import { Router } from "express";
import { getBalance, listTransactions } from "./controller";

const router = Router();

router.get("/", getBalance);
router.get("/transactions", listTransactions);

export default router;
