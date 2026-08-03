const mongoose=require('mongoose');
const SessionSchema=new mongoose.Schema({
      title:{
        type:String,
        required:true
    },


    description:{
        type:String,
        default:""
    },


    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },


    participants:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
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
})
const SessionModel=new mongoose.model('Session',SessionSchema);
module.exports=SessionModel