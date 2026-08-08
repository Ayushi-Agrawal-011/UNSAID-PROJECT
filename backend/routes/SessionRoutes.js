const express = require("express");

const router = express.Router();


const {
    createSession,joinSession, submitPerspective,getMySessions, getSessionById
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

router.post(

    "/submit-perspective",

    authMiddleware,

    submitPerspective

);
router.get(
    "/my-sessions",
    authMiddleware,
    getMySessions
);
router.get(
    "/:sessionId",
    authMiddleware,
    getSessionById
);
module.exports = router;