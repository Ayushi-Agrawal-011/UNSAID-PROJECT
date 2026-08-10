const Session = require("../models/Session");

const User = require("../models/User");
// generate invite code
const generateCode = ()=>{

    return Math.random()
    .toString(36)
    .substring(2,8)
    .toUpperCase();

};



const createSession = async(req,res)=>{

    try{

        const {
            title,
            description
        } = req.body;



        const inviteCode = generateCode();



        const session = new Session({

            title,

            description,

            createdBy:req.user.id,


            inviteCode,


            participants:[
                {
                    user:req.user.id,
                    hasSubmitted:false
                }
            ]

        });



        await session.save();



        res.status(201).json({

            message:"Session created successfully",

            session

        });


    }
    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};

const joinSession = async(req,res)=>{

    try{

        const {inviteCode} = req.body;


        const session = await Session.findOne({
            inviteCode
        });


        if(!session){

            return res.status(404).json({

                message:"Session not found"

            });

        }


        const alreadyJoined = session.participants.some(
            (participant)=>
            participant.user.toString() === req.user.id
        );


        if(alreadyJoined){

            return res.status(400).json({

                message:"Already joined"

            });

        }



        session.participants.push({

            user:req.user.id,

            hasSubmitted:false

        });


        await session.save();



        res.status(200).json({

            message:"Joined session successfully",

            session

        });


    }
    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
const submitPerspective = async(req,res)=>{

    try{

        const {
            sessionId,
            story,
            feelings,
            expectations,
            additionalNotes
        } = req.body;


        const session = await Session.findById(sessionId);

        if(!session){

            return res.status(404).json({

                message:"Session not found"

            });

        }


        const participant = session.participants.find(

            (p)=>p.user.toString()===req.user.id

        );


        if(!participant){

            return res.status(403).json({

                message:"You are not a participant of this session"

            });

        }


        participant.perspective.story = story;

        participant.perspective.feelings = feelings;

        participant.perspective.expectations = expectations;

        participant.perspective.additionalNotes = additionalNotes;

        participant.hasSubmitted = true;


        const everyoneSubmitted = session.participants.every(

            (p)=>p.hasSubmitted

        );


        if(everyoneSubmitted){

            session.status = "active";

        }


        await session.save();


        res.status(200).json({

            message:"Perspective submitted successfully",

            session

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
const getMySessions = async (req, res) => {

    try {

        const userId = req.user.id;

        const sessions = await Session.find({
            $or: [
                { createdBy: userId },
                { "participants.user": userId }
            ]
        })
        .sort({ createdAt: -1 });


        res.status(200).json({

            sessions

        });

    }
    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

const getSessionById = async (req, res) => {

    try {

        const { sessionId } = req.params;

        const session = await Session.findById(sessionId)
            .populate("createdBy", "name email")
            .populate("participants.user", "name email");


        if (!session) {

            return res.status(404).json({

                message: "Session not found"

            });

        }


        const isParticipant = session.participants.some(

            (participant) =>
                participant.user._id.toString() === req.user.id

        );


        if (!isParticipant) {

            return res.status(403).json({

                message: "You are not a participant of this session"

            });

        }


        res.status(200).json({

            session

        });

    }
    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


module.exports = {
    createSession
    ,joinSession
    ,submitPerspective
    ,getMySessions,
    getSessionById
};