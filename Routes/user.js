import express from "express";
import User from "../Models/user.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import authication from "../Middlewares/userauth.js";
import { Addbook,updatebook,deletbook,getbooks,getrecentbooks, getbookbyid } from "./Book.js";
import { Addbooktofaviourt,removebooktofaviourt,allfaviourtbooks } from "../Routes/Faviourt.js";
import { Addtocart,removefromcart ,allcart} from "./Cart.js";
import { placeorder,getorderhistory,alloverorder,updateorderstatus,deletorderhistory,deleteAllOrderHistory } from "./Order.js";
const router = express.Router();

router.post("/signup", async (req, res) => {
    try {

        const { name, email, password, address } = req.body;
        const user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });
        else {
            const hashpassword = await bcrypt.hash(password, 10)
            const newUser = new User({ name, email, password: hashpassword, address });
            const savedUser = await newUser.save();
            res.json({ massage : ' Resgister Successfully ' });
        }

    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }

});
// Login
router.post("/login", async (req, res) => {
    try {

        const { name, password } = req.body;
        const user = await User.findOne({ name });
        if (!user) return res.status(400).json({ message: "User not Found ! Please Signup First " });
        else {
            const ismatch = await bcrypt.compare(password, user.password);
            if (ismatch) {
                const authClaims = [
                    {    name: user.name  },
                    {    role: user.role  }
                ]
                const token = jwt.sign({ authClaims }, process.env.JWT_SECRET, { expiresIn: "30d" })
                res.status(200).json({id : user._id, role : user.role ,token : token ,message: "Login Success" })
            }
            else {
                res.status(400).json({ message: "Incorrect Password" });
            }
        }

    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }

});
// get user by token
router.get('/userinfo',authication,async(req,res)=>{
    try{
          const {id} = req.headers;
          const user = await User.findById(id).select("-password");;
          return res.status(200).json({user})
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }

})
// update address
router.put('/updateAddress',authication,async(req,res)=>{
    try{
        const {id} = req.headers;
        const {address} = req.body;
        const user = await User.findByIdAndUpdate(id, {address : address});
        res.status(200).json({massage:" Address updated successfully    "})
    }
    catch(error){
        res.status(400).json({message: error.message});
    }
})
router.post('/admin/addbook',authication,Addbook)
router.put('/admin/updatebook',authication,updatebook)
router.delete('/admin/deletbook',authication,deletbook)
router.get('/getallbooks',getbooks)
router.get('/getrecentbooks',getrecentbooks)
router.get('/getbookbyid/:id',getbookbyid)
router.put('/addtofaviourt',authication,Addbooktofaviourt)
router.put('/removetofaviourt',authication,removebooktofaviourt)
router.get('/allofaviourt',authication,allfaviourtbooks)
router.put('/addtocart',authication,Addtocart)
router.put('/removefromcart',authication,removefromcart)
router.get('/allcarts',authication,allcart)
router.post('/placeorder',authication,placeorder)
router.get('/getorderhistory',authication,getorderhistory)
router.get('/getorders',authication,alloverorder)
router.put('/updateorderstatus',authication,updateorderstatus)
router.delete('/deletorder/:id',authication,deletorderhistory)
router.delete('/delete-all-orders/:id',authication,deleteAllOrderHistory)



export default router;