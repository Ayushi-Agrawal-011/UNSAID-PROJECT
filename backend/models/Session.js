const mongoose = require("mongoose");
const participantSchema = new mongoose.Schema({

user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Users",
    required:true
},

hasSubmitted:{
    type:Boolean,
    default:false
},

perspective:{

    story:{
        type:String,
        default:""
    },

    feelings:{
        type:String,
        default:""
    },

    expectations:{
        type:String,
        default:""
    },

    additionalNotes:{
        type:String,
        default:""
    }

}

},{
_id:false
});


const sessionSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true,
        trim:true
    },

    description:{
        type:String,
        required:true,
        trim:true
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users",
        required:true
    },

    inviteCode:{
        type:String,
        required:true,
        unique:true
    },

    participants:[
        participantSchema
    ],

    status:{
        type:String,
        enum:[
            "waiting",
            "active",
            "completed"
        ],
        default:"waiting"
    }

},{
    timestamps:true
});


module.exports = mongoose.model("Session",sessionSchema);