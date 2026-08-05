const Session = require("../models/Session");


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

module.exports = {
    createSession
    ,joinSession
};