import mongoose from 'mongoose';

const invoiceSchema =  mongoose.Schema({
    invo_user_id:{
        type: mongoose.Types.ObjectId,
    },
    invo_product_data: [{
        invo_product_id : {
            type : mongoose.Types.ObjectId, ref : "products", required : true
        },
        invo_product_stock : {
            type : Number, required : true
        },
        invo_product_discount : [{
            discount_type : {
                type : Boolean, required : true   // true : flat, false : percent
            },
            discount_amount : {
                type : Number, required : true
            }
        }]
    }],
    invo_gst: {
        type: Number
    },
    invo_profit : {
        type : Number
    },
    invo_total: {
        type: Number
    },
    invo_payment_mode: {
        type: String, enum : ['cash', 'upi'], required : true
    },
    invo_status: {
        type: String, enum: ['pending', 'paid'], default : "pending"
    },
}, {timestamps:true});

export const InvoiceModel = mongoose.model('invoices', invoiceSchema);

