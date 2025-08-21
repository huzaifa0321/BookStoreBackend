import User from "../Models/user.js";
const Addbooktofaviourt = async(req,res)=>{
    try{
        const { bookid,id } = req.headers;
        console.log(bookid);
        const user = await User.findById(id);
        const isbookfaviourt = user.favourities.includes(bookid);
        if(isbookfaviourt){
            return res.status(400).json({ message: "Book already In favourites" });
        }
        else{
            await User.findByIdAndUpdate(id,{$push : {favourities : bookid}})
            return res.status(200).json({ message: "Book added in favourites successfully" });
        }
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}


const removebooktofaviourt = async(req,res)=>{
    try{
        const { bookid,id } = req.headers;
        const user = await User.findById(id);
        const isbookfaviourt = user.favourities.includes(bookid);
        if(isbookfaviourt){
            await User.findByIdAndUpdate(id,{$pull : {favourities : bookid}})
            console.log(user.favourities)
            return res.status(200).json({ message: "Book Remove to from  your favourites successfully" });
        }

    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
}


const allfaviourtbooks = async (req, res) => {
    try {
      const { id } = req.headers;
      const userdata = await User.findById(id).populate("favourities"); // Ensure 'favourities' is referenced properly
      if (!userdata) {
        return res.status(404).json({ message: "User not found" });
      }
      const allfavorites = userdata.favourities;
      return res.status(200).json({ data: allfavorites });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  



export {Addbooktofaviourt,removebooktofaviourt,allfaviourtbooks};