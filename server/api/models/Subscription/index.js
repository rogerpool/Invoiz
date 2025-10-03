import mongoose from 'mongoose';

const subscriptionSchema =  mongoose.Schema({
    sub_user_id : {
        type : mongoose.Types.ObjectId, ref : "users", required : true
    },
    sub_start_date : {
        type : String
    },
    sub_end_date : {
        type : String
    },
    auto_renewal : {
        type : Boolean, default : true
    },
    sub_razorpay_subscription_id : {
        type : String, required : true
    },
    sub_status: {
        type: String, enum : ["created", "active", "cancelled"], default: "created"
    }
    
}, {timestamps:true});

export const SubscriptionModel = mongoose.model('subscriptions', subscriptionSchema);


