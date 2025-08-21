import mongoose from "mongoose";

const order = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    book:
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'book'
        }
    ,
    status:[
        {
            type: String,
            status: String,
            default: 'Pending'
        }
    ],
},{timestamps:true})

const orderbyuser = mongoose.model('Order',order);
export default orderbyuser;