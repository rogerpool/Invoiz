import { Router } from "express";
const router = Router();
import "express-async-errors";
import user from "./user.js";
import subscription from "./subscription.js"
import product from "./product.js"
import invoice from "./invoice.js"
import controlJwt from "../middleware/controlJwt.js";
import { reportAnalysis } from "../controllers/report/index.js";

router.use('/user', user);
router.use('/subscription', controlJwt, subscription)
router.use('/product', controlJwt, product)
router.use('/invoice', controlJwt, invoice)
router.use('/report', controlJwt, reportAnalysis)

export default router;