const express = require("express");

const router = express.Router();


const {
    createSession,joinSession
} = require("../controllers/sessionControllers");


const authMiddleware = require("../middleware/authMiddleware");



// Create Session
router.post(
    "/create",
    authMiddleware,
    createSession
);
router.post(
    "/join",
    authMiddleware,
    joinSession
);


module.exports = router;