const Message = require("../models/Message");
const Session = require("../models/Session");
const User = require("../models/User");
const sendMessage = async (req, res) => {

    try {

        const { sessionId, text } = req.body;

        const userId = req.user.id;


        if (!sessionId || !text || !text.trim()) {

            return res.status(400).json({
                message: "Session ID and message are required"
            });

        }


        const session = await Session.findById(sessionId);

        if (!session) {

            return res.status(404).json({
                message: "Session not found"
            });

        }


        // Check participant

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


        const message = await Message.create({

            session: sessionId,

            sender: userId,

            text: text.trim()

        });


        res.status(201).json({

            message: "Message sent successfully",

            data: message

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



// GET MY MESSAGES ONLY

const getMessages = async (req, res) => {

    try {

        const { sessionId } = req.params;

        const userId = req.user.id;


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


        // VERY IMPORTANT:
        // Only current user's messages are returned.

        const messages = await Message.find({

            session: sessionId,

            sender: userId

        })
        .sort({
            createdAt: 1
        });


        res.status(200).json({

            messages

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
    sendMessage,
    getMessages
};