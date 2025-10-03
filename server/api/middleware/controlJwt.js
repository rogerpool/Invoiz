import jsonwebtoken from 'jsonwebtoken';
import { UserModel } from '../models/user/index.js';

export default async (req, res, next) => {
    let token = req.headers.authtoken
    
    let data = "";
    if (token) {
        
        try{
            data = jsonwebtoken.verify(token, process.env.JWT_SECRET_KEY)
        }catch (e) {
            return res.status(401).send({error: 'Bad token provided!'})
        }
        req.user_id = data._id
        
        next();

    } else {
        return res.status(400).send({
            error: 'Authorization header is missing',
          });
    }
}