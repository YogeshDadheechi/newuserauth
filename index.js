import express from "express";

const app = express();

app.get("/",(req,res)=>{
    console.log("request received");
    res.send({message:"ok"})
})

app.listen(5000,()=>console.log("server open"));