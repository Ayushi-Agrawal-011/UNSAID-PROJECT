const Perspective = require("../models/Perspective");
const Session = require("../models/Session");
const OpenAI = require("openai");

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});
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
const analyzePerspective = async (req, res) => {

    try {

        const userId = req.user.id;
        const { sessionId } = req.params;

        console.log("========== ANALYZE ==========");
        console.log("sessionId:", sessionId);
        console.log("userId:", userId);


        // Find ONLY the logged-in user's perspective

        const perspective = await Perspective.findOne({
            session: sessionId,
            user: userId
        });

console.log("FOUND PERSPECTIVE:", perspective);
        if (!perspective) {

            return res.status(404).json({
                message: "Perspective not submitted yet"
            });

        }


        const prompt = `
You are an AI reflection assistant for a communication
and perspective-understanding application.

Your job is NOT to decide who is right or wrong.

Analyze ONLY the user's own perspective.

Situation:
${perspective.situation}

Thoughts:
${perspective.thoughts}

Feelings:
${perspective.feelings}

Expectations:
${perspective.expectations}

Concerns:
${perspective.concerns || "None provided"}

Give a short, empathetic analysis with these sections:

1. What you may be experiencing
2. Possible assumptions
3. What may be unclear
4. What you may need from the other person
5. One reflection question

Do not invent facts.
Do not assume the other person's intentions.
Do not mention or reveal another participant's perspective.
Do not judge who is right or wrong.
`;


        const response = await openai.responses.create({

            model: "gpt-5-mini",

            input: prompt

        });


        const analysis = response.output_text;


        perspective.aiAnalysis = analysis;

        await perspective.save();


        return res.status(200).json({

            message: "Perspective analyzed successfully",

            analysis

        });

    }
    catch (error) {

        console.log("AI ANALYSIS ERROR:", error);

        return res.status(500).json({

            message: "AI analysis failed",

            error: error.message

        });

    }

};
module.exports = {
    submitPerspective,
    getMyPerspective,
    updatePerspective,
    analyzePerspective
};