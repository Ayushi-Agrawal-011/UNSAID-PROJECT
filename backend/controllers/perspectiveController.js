const Perspective = require("../models/Perspective");
const Session = require("../models/Session");
const submitPerspective = async (req, res) => {

    try {

        const userId = req.user.id;

        const {
            sessionId,
            situation,
            thoughts,
            feelings,
            expectations,
            concerns
        } = req.body;


        if (
            !sessionId ||
            !situation ||
            !thoughts ||
            !feelings ||
            !expectations
        ) {

            return res.status(400).json({
                message: "Please provide all required fields"
            });

        }


        const session = await Session.findById(sessionId);

        if (!session) {

            return res.status(404).json({
                message: "Session not found"
            });

        }


        // Check whether user belongs to session

        const isParticipant =
            session.createdBy.toString() === userId ||
            session.participants.some(
                (participant) =>
                    participant.user.toString() === userId
            );


        if (!isParticipant) {

            return res.status(403).json({
                message: "You are not a participant of this session"
            });

        }


        // Check whether perspective already exists

        const existingPerspective =
            await Perspective.findOne({
                session: sessionId,
                user: userId
            });


        if (existingPerspective) {

            return res.status(400).json({
                message: "You have already submitted your perspective"
            });

        }


        const perspective = await Perspective.create({

            session: sessionId,

            user: userId,

            situation,

            thoughts,

            feelings,

            expectations,

            concerns: concerns || ""

        });


        res.status(201).json({

            message: "Perspective submitted successfully",

            perspective

        });

    }
    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server error",

            error: error.message

        });

    }

};

const getMyPerspective = async (req, res) => {

    try {

        const userId = req.user.id;

        const { sessionId } = req.params;


        const session = await Session.findById(sessionId);

        if (!session) {

            return res.status(404).json({
                message: "Session not found"
            });

        }


        const isParticipant =
            session.createdBy.toString() === userId ||
            session.participants.some(
                (participant) =>
                    participant.user.toString() === userId
            );


        if (!isParticipant) {

            return res.status(403).json({
                message: "You are not a participant of this session"
            });

        }


        const perspective =
            await Perspective.findOne({
                session: sessionId,
                user: userId
            });


        if (!perspective) {

            return res.status(404).json({
                message: "Perspective not submitted yet"
            });

        }


        res.status(200).json({

            perspective

        });

    }
    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server error",

            error: error.message

        });

    }

};
const updatePerspective = async (req, res) => {

    try {

        const userId = req.user.id;

        const { sessionId } = req.params;

        const {
            situation,
            thoughts,
            feelings,
            expectations,
            concerns
        } = req.body;


        const perspective =
            await Perspective.findOne({
                session: sessionId,
                user: userId
            });


        if (!perspective) {

            return res.status(404).json({
                message: "Perspective not found"
            });

        }


        perspective.situation =
            situation ?? perspective.situation;

        perspective.thoughts =
            thoughts ?? perspective.thoughts;

        perspective.feelings =
            feelings ?? perspective.feelings;

        perspective.expectations =
            expectations ?? perspective.expectations;

        perspective.concerns =
            concerns ?? perspective.concerns;


        await perspective.save();


        res.status(200).json({

            message: "Perspective updated successfully",

            perspective

        });

    }
    catch (error) {

        console.log(error);

        res.status(500).json({

            message: "Server error",

            error: error.message

        });

    }

};
module.exports = {
    submitPerspective,
    getMyPerspective,
    updatePerspective
};