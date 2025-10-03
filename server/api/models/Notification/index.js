import mongoose from 'mongoose';

const notificationSchema =  mongoose.Schema({
    content : {
        type : String, required : true
    },
    user_id : {
        type : mongoose.Types.ObjectId, required : true, ref : 'users'
    },
    type : {
        type : String, enum : ['info'], default : "info"
    },
    isRead : {
        type : Boolean, required : true, default : false
    }
}, {timestamps:true});

export const NotificationModel = mongoose.model('notifications', notificationSchema);


