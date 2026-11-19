import express from "express";
const app = express();
app.get("/", (req,res)=>{
    res.send("This is the  the home page of server");
})

const port=300;
app.listen(port, (req, res)=>{
    console.log("server running on ", port);
})
