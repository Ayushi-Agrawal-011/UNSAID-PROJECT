const express=require('express')
const app=express()
const dotenv=require('dotenv')
dotenv.config();
const cors = require("cors");
app.use(cors())
const userRoutes = require("./routes/userRoutes");
const sessionRoutes=require("./routes/sessionRoutes");
const perspectiveRoutes =
    require("./routes/perspectiveRoutes");
const messageRoutes = require("./routes/messageRoutes");

app.use(express.json())
app.use("/api/users", userRoutes);

app.use(
    "/api/session",
    sessionRoutes
);
app.use(
    "/api/messages",
    messageRoutes
);
app.use(express.urlencoded({extended:true}))
app.get("/", (req, res) => {
    res.send("UNSAID Backend Running");
});

app.use(
    "/api/perspective",
    perspectiveRoutes
);
module.exports=app;