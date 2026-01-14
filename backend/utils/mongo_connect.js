
import mongoose from "mongoose";


const URI = "mongodb://localhost:27017/SimpliIQ";

const mongo_connectDb= async()=>{
    try{
        mongoose.connect(URI);
        console.log("connection complete");
        

    }catch(err){
        console.log("error in connection", err);
        process.exit(0);
        
    }
}

export default mongo_connectDb;

