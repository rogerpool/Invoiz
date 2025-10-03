import errorJson from '../../../utils/error.js';
import * as dotenv from 'dotenv'
import { UserModel } from '../../models/user/userModel.js';
dotenv.config()

export default async (req,res) => {
  try {
    console.log("getme", req.user_id)
    const me_id = req.user_id
    const meData = await UserModel.findById(me_id).select("user_name user_email user_mobile")
    
    const responseData = {
      success : true,
      data : {
        name : meData.user_name,
        email : meData.user_email,
        phone : meData.user_mobile,
        unReadNotificationCount : 10,
      }
    }
    return res.status(200).send(responseData);
  } catch (err) {
    return res.status(500).send(errorJson('An error accured!'))
  }
}