import { InvoiceModel } from '../../models/Invoice/index.js';
import * as dotenv from 'dotenv'
import { ProductModel } from '../../models/Product/index.js';
import { NotificationModel } from '../../models/Notification/index.js';
dotenv.config()

export const createInvoice = async (req,res) => {

    let {invo_product_data, invo_gst, invo_payment_mode} = req.body;

    let invo_profit = 0
    let invo_total = 0

    const itemFunc = async (item) => {
        let invo_profit_tmp = 0
        let invo_total_tmp = 0

        let product_price = await ProductModel.findOne({_id : item['invo_product_id']})
        
        invo_profit_tmp += (product_price['prod_sell_price'] - product_price['prod_base_price']) * item['invo_product_stock']
        invo_total_tmp += product_price['prod_sell_price'] * item['invo_product_stock']
        
        if(item['invo_product_discount'][0]['discount_type']){
            invo_profit_tmp -= item['invo_product_discount'][0]['discount_amount'] * item['invo_product_stock']
            invo_total_tmp -= item['invo_product_discount'][0]['discount_amount'] * item['invo_product_stock']  
        }
        else {
            invo_profit_tmp *= (1- item['invo_product_discount'][0]['discount_amount'])
            invo_total_tmp *= (1 - item['invo_product_discount'][0]['discount_amount'])
        }

        await ProductModel.findOneAndUpdate(
            {_id : item['invo_product_id']},
            {$inc : {prod_stock : (-1) * item['invo_product_stock']} },
            {new : true}
        ).then(async (updatedProduct) => {
            if(updatedProduct.prod_stock < updatedProduct.prod_low_stock_amount){
                await ProductModel.findOneAndUpdate(
                    {_id : item['invo_product_id']},
                    {prod_stock_type : "low_stock" }
                )
                await NotificationModel.create({
                    user_id : req.user_id,
                    content : `Low stock alert: ${updatedProduct.prod_name} has only ${updatedProduct.prod_stock} left.`
                })
            }
        })

        invo_profit += invo_profit_tmp
        invo_total +=invo_total_tmp
    }

    await Promise.all(invo_product_data.map(item => itemFunc(item)))

    let newInvo = new InvoiceModel({
        invo_user_id : req.user_id,
        invo_product_data : invo_product_data,
        invo_gst : invo_gst,
        invo_profit : invo_profit,
        invo_total : invo_total * (1 + invo_gst),
        invo_payment_mode : invo_payment_mode
    })

    let createInvo = await newInvo.save()

    return res.status(200).send("create invoice")
};