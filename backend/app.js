const express=require('express')
const app=express()
const dotenv=require('dotenv')
dotenv.config();
const cors = require("cors");
app.use(cors())
const userRoutes = require("./routes/userRoutes");
app.use(express.json())
app.use("/api/users", userRoutes);


app.use(express.urlencoded({extended:true}))
app.get("/", (req, res) => {
    res.send("UNSAID Backend Running");
});
module.exports=app;