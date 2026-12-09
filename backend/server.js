import express from "express";

const app = express();

app.get("/", (req, res)=>{
    res.send("server is running");
})

app.listen(5000, ()=>{
    console.log("server is running on port: http://localhost:5000");
})