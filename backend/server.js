const app = require("./app.js");
const PORT = process.env.PORT || 8080;
const connectDB = require("./config/db");
connectDB();
app.listen(PORT,()=>{
    console.log("Server connected successfully");
});