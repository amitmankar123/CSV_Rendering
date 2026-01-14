import "dotenv/config";
import express from "express";
import cors from "cors";
import mongo_connectDb from "./utils/mongo_connect.js";
import app from "./app.js";
 


app.use(express.json());   // upcoming routes ko as a JSON use kr ske
app.use(express.urlencoded({extended:true}))


const PORT = 5000;
mongo_connectDb ()
.then(()=>{
    app.listen(PORT ,()=>{
        console.log("NPM is runing", PORT)
     })
})
