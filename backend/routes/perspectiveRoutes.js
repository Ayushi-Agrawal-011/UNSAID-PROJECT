const express = require("express");

const router = express.Router();

const {
    submitPerspective,
    getMyPerspective,
    updatePerspective,
    analyzePerspective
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

router.post(
    "/analyze/:sessionId",
    authMiddleware,
    analyzePerspective
);
module.exports = router;