const mongoose=require("mongoose")
const UserModel=require("../models/User")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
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
const loginUser=async(req,res)=>{
    try{
    const {name,email,password}=req.body;
     const existingUser = await UserModel.findOne({email});

if(!existingUser){
    return res.status(400).json({
        message:"User doesn't exists"
    });
}
    const isPasswordCorrect = await bcrypt.compare(
            password,
            existingUser.password
        );


        if(!isPasswordCorrect){
            return res.status(400).json({
                message:"Invalid password"
            });
        }
const token = jwt.sign(
    {
        id: existingUser._id,
        email: existingUser.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn:"7d"
    }
);

        res.status(200).json({

    message:"Login successful",

    token,

    user:{
        id:existingUser._id,
        name:existingUser.name,
        email:existingUser.email
    }

});

   
    }
    catch(error){
 res.status(500).json({
            message:error.message
        });
    }
}
module.exports = {
    registerUser,loginUser
};