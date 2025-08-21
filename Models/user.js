import mongoose from "mongoose";

const  user = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: "user",
        enum : ["admin", "user"]
    },  
    address:{ 
        type: String,
        required: true
    },
    favourities:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "book",
        }
    ],
    cart:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "book",
        }
    ],
    order:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "Order",
        }
    ],
    avater:{
        type: String,
        default: "https://png.pngtree.com/png-clipart/20221207/ourmid/pngtree-business-man-avatar-png-image_6514640.png"
    }
},{timestamps : true})

const User = mongoose.model("User", user);

export default User;