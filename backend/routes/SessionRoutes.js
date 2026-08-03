const express = require("express");

const router = express.Router();


const {
    createSession
}=require("../controllers/SessionControllers");


const authMiddleware = require("../middleware/authMiddleware");



router.post(
    "/create",
    authMiddleware,
    createSession
);



module.exports=router;