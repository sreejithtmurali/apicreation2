const PORT=process.env.PORT||8000;
const productroutes=require("./routes/product")
const express=require("express");
const app=express();
const connectDB=require("./db/connect");
require("dotenv").config();


// root
app.get("/",(req,res)=>{
    res.send(" Hai am Live");
});
app.use("/api/products",productroutes)

 const start=async ()=>{
   
    try{
        await connectDB(process.env.MONGODB_URL);
        console.log(" connected to db");

        app.listen(PORT,()=>{

            console.log(`connected  to server:${PORT}`);
            
        });
    }catch(e){
        console.log(e);
        
    }

 };
 start();