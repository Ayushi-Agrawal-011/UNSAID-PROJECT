const express = require("express");

const router = express.Router();

const {
    submitPerspective,
    getMyPerspective,
    updatePerspective
} = require("../controllers/perspectiveController");

const authMiddleware = require("../middleware/authMiddleware");
router.post(
    "/submit",
    authMiddleware,
    submitPerspective
);


router.get(
    "/:sessionId",
    authMiddleware,
    getMyPerspective
);


router.put(
    "/:sessionId",
    authMiddleware,
    updatePerspective
);


module.exports = router;