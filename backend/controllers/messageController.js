const Message = require("../models/Message");
const Session = require("../models/Session");
const User = require("../models/User");
const sendMessage = async (req, res) => {
    try {

        const { sessionId, text } = req.body;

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

        const isParticipant = session.participants.some(
            (participant) =>
                participant.user.toString() === req.user.id.toString()
        );

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not a participant of this session"
            });
        }

        const newMessage = await Message.create({
            session: sessionId,
            sender: req.user.id,
            text: text.trim()
        });

        const populatedMessage = await Message.findById(
            newMessage._id
        ).populate("sender", "name email");

        return res.status(201).json({
            message: "Message sent successfully",
            data: populatedMessage
        });

    } catch (error) {

        console.error("SEND MESSAGE ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


const getMessages = async (req, res) => {

    try {

        const { sessionId } = req.params;

        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({
                message: "Session not found"
            });
        }

        const isParticipant = session.participants.some(
            (participant) =>
                participant.user.toString() === req.user.id.toString()
        );

        if (!isParticipant) {
            return res.status(403).json({
                message: "You are not a participant of this session"
            });
        }

        const messages = await Message.find({
            session: sessionId
        })
            .populate("sender", "name email")
            .sort({ createdAt: 1 });

        return res.status(200).json({
            messages
        });

    } catch (error) {

        console.error("GET MESSAGES ERROR:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    sendMessage,
    getMessages
};