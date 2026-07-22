
const express = require('express');

const router=express.Router();
const usercontroller=require("../controllers/userController");

router.post('/register',usercontroller.registerUser);
module.exports=router;