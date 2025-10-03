import bcryptjs from 'bcryptjs';
import { signAccessToken } from '../../../../utils/jwtHelper.js';
import { UserModel, validateUserLogin } from '../../../models/user/index.js';
import errorJson from '../../../../utils/error.js';
import * as dotenv from 'dotenv'
dotenv.config()

let errorObject = {}
export default async (req,res) => {
    console.log(req.body)
    const {error} = validateUserLogin(req.body);
    if(error){
        if (error.details[0].message.includes("email")) errorObject = {
            msg:"Please provide a valid email!"
        }
        else if (error.details[0].message.includes("password")) errorObject = {
            msg: "Please provide a password that longer than 6 letters and shorter than 20 letters."
        }
        else errorObject = {
            msg:"Please provide all the required fields!"
            }

        return res
            .status(400)
            .json(errorJson(errorObject.msg,"Error while trying to login!"))
    }

    let {email, user_password} = req.body
    const user = await UserModel.findOne({user_email: email.trim()})
        .select("+user_password")
        .catch((err) => {
            return res
                .status(500)
                .json(errorJson(err,'An internal server error occurred, please try again.'))});
    if(!user)
        return res
            .status(404)
            .json(errorJson("404 Error","An account with this email address was not found."))

    const match = await bcryptjs.compare(user_password, user.user_password);
    if(!match)
        return res
            .status(400)
            .json(errorJson("400 error","You have entered an invalid email or password."))


    const authorization_token = await signAccessToken(user._id);

    await UserModel.updateOne(
    { user_email: email.trim() },
    {
      $set: {  lastLogin: Date.now() },
    }).catch((err) => {return res
      .status(500)
      .json(
        errorJson(
          err,
          "An internal server error occurred.",)
      );
    });

    res.cookie("authToken", authorization_token, {
        // httpOnly: true,    // prevents JS access (XSS protection)
        // secure: false,     // set true if using HTTPS
        sameSite: "strict" // CSRF protection
    });

    return res.status(200).send({ "success" : true, "token" : authorization_token})
};