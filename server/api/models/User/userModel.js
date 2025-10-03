import mongoose from 'mongoose';
const email_match =  /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/


const userSchema =  mongoose.Schema({
    user_id:{
        type:String, required:true
    },
    user_name:{
        type:String, required:true
    },
    user_email:{
        type:String, required:true, unique:true, match: email_match
    },
    user_mobile:{
        type:String
    },
    user_password:{
        type:String, required:true, select:false
    },
    user_subscription_id:{
        type:mongoose.Types.ObjectId
    },
    user_fcmToken : {
        type : String
    },
    lastLogin: {
        type: Date,
    },
    active: {
        type: Boolean, default : false
    },
    resetPasswordToken: {
        type: String
    },
    resetPasswordExpire: {
        type: Date
    }

},{timestamps:true});

export const UserModel = mongoose.model('users',userSchema);

userSchema.methods.getResetPasswordToken =  () => {
    const resetToken = crypto.randomBytes(20).toString('hex')
    console.log(resetToken)
    this.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')
    this.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
    return resetToken;
}
