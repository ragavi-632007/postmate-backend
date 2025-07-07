const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    text:{
        type:String,
        required:[true,"Comment text is requires"],
        trim:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
    },
    createdAt:{
        type:Date,
        default:Date.now,
    }
},
{timestamps:true}
);

const Comment = mongoose.model("Comment",commentSchema);

module.exports=Comment;
