import { Router } from "express";
const router = Router();
import { createInvoice } from "../controllers/invoice/index.js";

router.post('/',  createInvoice);

export default router;