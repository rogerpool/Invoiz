import mongoose from "mongoose";

const businessSchema = mongoose.Schema({
    busi_id : {
        type: mongoose.Types.ObjectId, require : true
    },
    busi_name: {
        type : String, require : true
    },
    busi_address : {
        type: String
    },
    busi_gst : {
        type : String, require : true
    },
    busi_upi_id: {
        type : String
    },
}, {timestamps : true})

export const BusinessModel = mongoose.model('businesses', businessSchema)