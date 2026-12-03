// require("dotenv").config(); We can use this if we want to use environment variables from a .env file but break consistency
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import app from "./app.js";

dotenv.config({
    path: './env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    })
})
.catch((err)=>{
    console.log("MONGODB connection FAILED !! ", err);
    process.exit(1);
})




