import mongoose from "mongoose";

const connection = async ()=>{
    
    try{
        const connect = await mongoose.connect(process.env.MONGODB_URI); 
        if(connect){
            console.log("Database Connected Successfully");
        }
    }
    catch(error){
        console.log(error);
    }

}


export default connection;