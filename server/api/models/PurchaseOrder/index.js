import mongoose from 'mongoose';

const purchaseOrderSchema =  mongoose.Schema({
    po_id: {
        type: String
    },
    po_supplier_id:{
        type: String,
    },
    po_product_id: {
        type: String
    },
    po_qty: {
        type: Number
    },
    po_cost_price: {
        type: Number
    },
    po_date: {
        type: Number
    },
}, {timestamps:true});

export const PurchaseOrderModel = mongoose.model('purchaseOrders', purchaseOrderSchema);


