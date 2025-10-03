import crypto from "crypto";
import { SubscriptionModel } from "../../models/Subscription/index.js";

export const razorpayWebhook = async (req, res) => {
  try {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const signature = req.headers["x-razorpay-signature"];

    // Verify webhook signature
    const shasum = crypto.createHmac("sha256", secret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");

    if (digest !== signature) {
      return res.status(400).json({ status: "failure", message: "Invalid signature" });
    }

    const event = req.body.event;
    const payload = req.body.payload;

    switch (event) {
      case "subscription.charged": {
        const subId = payload.subscription.entity.id;
        const subscription = await SubscriptionModel.findOne({ razorpay_subscription_id: subId });

        if (subscription) {
          // Extend subscription by 1 month (or your plan interval)
          let newStart = subscription.end_date && subscription.end_date > new Date()
            ? subscription.end_date   // if still valid, extend from end_date
            : new Date();             // else extend from now

          let newEnd = new Date(newStart);
          newEnd.setMonth(newEnd.getMonth() + 1); // Add 1 month

          subscription.status = "active";
          subscription.start_date = newStart;
          subscription.end_date = newEnd;
          await subscription.save();

          console.log(`✅ Subscription ${subId} renewed until ${newEnd}`);
        }
        break;
      }

      case "subscription.cancelled": {
        const subId = payload.subscription.entity.id;
        await SubscriptionModel.findOneAndUpdate(
          { razorpay_subscription_id: subId },
          { status: "cancelled" }
        );
        console.log(`❌ Subscription ${subId} cancelled`);
        break;
      }

      case "payment.failed": {
        const subId = payload.payment.entity.subscription_id;
        await Subscription.findOneAndUpdate(
          { razorpay_subscription_id: subId },
          { status: "payment_failed" }
        );
        console.log(`⚠️ Payment failed for subscription ${subId}`);
        break;
      }

      default:
        console.log("Unhandled event:", event);
    }

    res.json({ status: "ok" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
