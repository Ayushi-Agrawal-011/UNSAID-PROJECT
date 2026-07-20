const express=require('express')
const app=express()
const dotenv=require('dotenv')
dotenv.config();

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.get("/", (req, res) => {
    res.send("UNSAID Backend Running");
});
module.exports=app;