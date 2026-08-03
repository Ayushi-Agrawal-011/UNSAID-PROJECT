const Session=require('../models/Session')
const createSession = async(req,res)=>{

    try{

        const {
            title,
            description
        } = req.body;


        const session = new Session({

            title,

            description,

            createdBy:req.user.id,

            participants:[
                req.user.id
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


module.exports={
    createSession
};