import orderbyuser from "../Models/order.js";
import Books from "../Models/Book.js";
import User from "../Models/user.js";
const placeorder = async(req,res)=>{

    try{
      const{id}=req.headers;
      const {order}=req.body;
      order.forEach(async order => {
        const neworder = new orderbyuser({ user:id , book:order._id });
        const alloreder = await neworder.save();

        await User.findByIdAndUpdate(id,{
            $push:{order: alloreder._id}
        })

        await User.findByIdAndUpdate(id,{
            $pull:{cart: order._id}
        })
        
      });

      return res.json({
        status : 'success',
        message : 'Order placed successfully'
      });
    }
    catch(error){
        res.status(400).json({message:error.message})
    }

}


const getorderhistory = async(req, res) => {
  try {
    const { id } = req.headers;
    
    // Correcting the path to 'order' and 'book' (case-sensitive)
    const userdata = await User.findById(id).populate({
      path: 'order',  // 'order' is the field in User schema
      populate: { path: 'book' } // 'book' refers to the Book model
    });
    
    if (!userdata) {
      return res.status(404).json({ status: 'error', message: 'User not found' });
    }
    
    const orderdata = userdata.order.reverse();

    res.json({ status: 'success', data: orderdata });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}



const alloverorder = async (req, res) => {
  try {
    // Find all orders and populate the user and book fields
    const userdata = await orderbyuser.find()
      .populate({
        path: 'user' // Populating the 'user' field in the 'Order' schema
      })
      .populate({
        path: 'book',  // Populating the 'book' field
      })
    
     

    if (userdata.length === 0) {
      return res.status(404).json({ status: 'error', message: 'No orders found' });
    }

    res.json({ status: 'success', data: userdata.reverse() });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const updateorderstatus = async (req, res) => {
  try {
    const { orderid } = req.headers;  // Assuming you pass orderid in headers
    const { status } = req.body;  // The new status to be updated

    // Directly update the status field (since it's a string, not an array)
    await orderbyuser.findByIdAndUpdate(orderid, { $set: { status: status } });

    return res.json({
      status: 'success',
      message: 'Order status updated successfully',
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const deletorderhistory = async (req, res) => {
  try {
    const { id } = req.params; // Extract the id from the request parameters
    await orderbyuser.findByIdAndDelete(id); // Pass the id directly
    res.status(201).json({ message: "Order deleted successfully" }); // Success response
  } catch (error) {
    res.status(400).json({ message: error.message }); // Error response
  }
};

const deleteAllOrderHistory = async (req, res) => {
  try {
    const { id } = req.params; // Assuming user ID is sent in the headers
    await orderbyuser.deleteMany({ userId: id }); // Filter by user ID to delete only their orders
    res.status(200).json({ message: "All orders deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




export {placeorder,getorderhistory,alloverorder,updateorderstatus,deletorderhistory,deleteAllOrderHistory};