const mongoose=require("mongoose")
const UserModel=require("../models/User")
const bcrypt = require("bcryptjs");
const registerUser=async(req,res)=>{
    try{
    const {name,email,password}=req.body;
     const existingUser = await UserModel.findOne({email});

if(existingUser){
    return res.status(400).json({
        message:"User already exists"
    });
}
    const hashedPassword = await bcrypt.hash(password,10);
    const user=new UserModel({name,email,password:hashedPassword});
  
     await user.save();
        res.status(201).json({
            message:"User registered successfully",
            user
        });
    }
    catch(error){
 res.status(500).json({
            message:error.message
        });
    }
}
module.exports = {
    registerUser
};