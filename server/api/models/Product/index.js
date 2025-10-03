import mongoose from "mongoose";

const productSchema = mongoose.Schema({
    prod_owner_id : {
        type : String, ref : "users"
    },
    prod_category: {
        type : String
    },
    prod_name : {
        type: String
    },
    prod_base_price : {
        type : Number
    },
    prod_sell_price: {
        type : Number
    },
    prod_low_stock_amount : {
        type : Number, default: '10'
    },
    prod_stock_type: { 
        type: String, enum: ["info", "low_stock"], default: "info" 
    },
    prod_stock : {
        type : Number
    },
}, {timestamps : true})

export const ProductModel = mongoose.model('products', productSchema)