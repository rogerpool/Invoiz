import Joi from "joi";

function validateRegister(user){
    const schema = Joi.object({
        user_id:Joi.string().required(),
        user_mobile : Joi.string().pattern(/^[6-9]\d{9}$/),
        email:Joi.string().trim().email().min(3).required(),
        user_password: Joi.string().min(6).max(20).required(),
        name:Joi.string().min(3).max(24).required(),
    })
    return schema.validate(user);
}

function validateUserLogin(user){
    const schema = Joi.object({
        email: Joi.string().trim().email().min(3).required(),
        user_password: Joi.string().min(6).max(20).required(),
    });
    return schema.validate(user);
}

export {  validateRegister,validateUserLogin }
