import { ProductModel } from '../../models/Product/index.js';
import { NotificationModel } from '../../models/Notification/index.js';
import * as dotenv from 'dotenv'
dotenv.config()

export const createProduct = async (req,res) => {

    let { prod_name, prod_category, prod_base_price, prod_sell_price, prod_stock, prod_low_stock_amount } = req.body

    await ProductModel.create({
        prod_name : prod_name,
        prod_category : prod_category,
        prod_base_price : prod_base_price,
        prod_sell_price : prod_sell_price,
        prod_low_stock_amount : prod_low_stock_amount,
        prod_stock : prod_stock,
    }).then(async (newProduct) => {
        if(newProduct.prod_stock < newProduct.prod_low_stock_amount){
            await ProductModel.findOneAndUpdate(
                {_id : newProduct._id},
                {prod_stock_type : "low_stock" }
            )
            await NotificationModel.create({
                user_id : req.user_id,
                content : `Low stock alert: ${newProduct.prod_name} has only ${newProduct.prod_stock} left.`
            })
            }
    })

    return res.status(200).send("create product")
};

export const updateProduct = async (req, res) => {
    let {id} = req.params
    console.log(id)
    let {prod_base_price, prod_sell_price, prod_low_stock_amount, prod_stock} = req.body;

    await ProductModel.findOneAndUpdate(
        {_id : id},
        {
            prod_base_price : prod_base_price,
            prod_sell_price : prod_sell_price,
            prod_low_stock_amount : prod_low_stock_amount,
            prod_stock : prod_stock,
        },
        { new: true, runValidators: true }
    ).then(async (updatedProduct) => {
        console.log(updatedProduct)
        if(updatedProduct.prod_stock < updatedProduct.prod_low_stock_amount){
            await ProductModel.findOneAndUpdate(
                {_id : updatedProduct._id},
                {prod_stock_type : "low_stock" }
            )
            await NotificationModel.create({
                user_id : req.user_id,
                content : `Low stock alert: ${updatedProduct.prod_name} has only ${updatedProduct.prod_stock} left.`
            })
        } else {
            await ProductModel.findOneAndUpdate(
                {_id : updatedProduct._id},
                {prod_stock_type : "info" }
            )
        }
       
    }) 
    return res.status(200).json("success");
    
}

export const deleteProduct = async(req, res) => {
    let id = req.params.id
    try {
        const result = await User.deleteOne({ _id: id });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully" });
   } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
  }
}