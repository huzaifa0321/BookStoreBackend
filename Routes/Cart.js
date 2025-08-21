import User from "../Models/user.js";

const Addtocart = async(req,res)=>{
    try{
           const {id,bookid}=req.headers;
           const user = await User.findById(id);
           const isbookinCart = user.cart.includes(bookid);
           if(isbookinCart){
                return res.status(400).json({ message: "Book already added to your cart" });
           }
           else{
                await User.findByIdAndUpdate(id,{$push : {cart : bookid}})
                console.log(user.cart)
                return res.status(200).json({ message: "Book added to your cart successfully" });
           }
    }
    catch(err){
        res.status(500).json({ message: err.message});
    }
};


const removefromcart = async(req,res)=>{
    try{
           const {id,bookid}=req.headers;
           const user = await User.findById(id);
           console.log(user)
           const isbookinCart = user.cart.includes(bookid);
           if(isbookinCart){
            await User.findByIdAndUpdate(id,{$pull : {cart : bookid}})
            return res.status(200).json({ message: "Book remove to your cart successfully" });
           }
 
    }
    catch(err){
        res.status(500).json({ message: err.message});
    }
};


const allcart = async(req,res)=>{
    try{
           const {id}=req.headers;
           const allcarts = await User.findById(id).populate("cart");
           const getcart=  allcarts.cart.reverse();
           res.status(200).json({data : getcart})
 
    }
    catch(err){
        res.status(500).json({ message: err.message});
    }
};

export {Addtocart,removefromcart,allcart};