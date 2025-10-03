import { Router } from "express";
const router = Router();
import { createSubscription, deleteSubscription } from "../controllers/subscription/index.js";
import { razorpayWebhook } from "../controllers/subscription/webhookController.js";

router.post('/', createSubscription);
router.delete('/:id', deleteSubscription)
router.post('/webhook', razorpayWebhook)

export default router;