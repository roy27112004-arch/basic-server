const express=require("express")
const app=express();

app.get("/",async(req,res)=>{
    return res.json("hello from cloud version 1")
})

app.listen(3000,()=>{
    console.log("server started...")
})