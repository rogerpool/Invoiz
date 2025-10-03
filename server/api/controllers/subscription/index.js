import Razorpay from 'razorpay'
import crypto from 'crypto'
import { SubscriptionModel } from '../../models/Subscription/index.js';
import * as dotenv from 'dotenv'
import generateRandomCode from '../../../utils/generate-random-code.js';
dotenv.config()

export const createSubscription = async (req,res) => {
    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 1);

    function formatDate(date) {
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
        const dd = String(date.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    }

    const razorpay = new Razorpay({
        key_id : process.env.RAZORPAY_KEY_ID,
        key_secret : process.env.RAZORPAY_KEY_SECRET
    })

    let { plan_id } = req.body

    const options = {
        plan_id : plan_id,
        customer_notify : 1,
        total_count : 12
    }

    const subscription = await razorpay.subscriptions.create(options)

    let newSub = new SubscriptionModel({
        sub_user_id : req.user_id,
        sub_plan_name : plan_id,
        sub_start_date : formatDate(startDate),
        sub_end_date : formatDate(endDate),
        sub_status : subscription.status,
        sub_razorpay_subscription_id : subscription.id
    })

    let createSub = await newSub.save()

    return res.status(200).send("create subscription")
};


export const verifySubscription = async (req, res) => {
  try {
    const { razorpay_payment_id, razorpay_subscription_id, razorpay_signature } = req.body;

    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_payment_id + "|" + razorpay_subscription_id)
      .digest("hex");

    if (generated_signature === razorpay_signature) {
      await SubscriptionModel.findOneAndUpdate(
        { razorpay_subscription_id },
        { status: "active", start_date: new Date() }
      );
      res.json({ status: "success" });
    } else {
      res.status(400).json({ status: "failure", message: "Invalid signature" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteSubscription = async(req, res) => {
    let id = req.params.id
    try {
        const result = await SubscriptionModel.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Subscription not found" });
        }

        res.json({ message: "Subscription deleted successfully" });
   } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
  }
}