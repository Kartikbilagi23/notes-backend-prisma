const mongoose=require("mongoose")
const noteSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,req:"User"},
    title:String,
    content:String,
    tags:[String],
    pinned:Boolean,
    archived:Boolean,
    deleted:Boolean
},{timestamps:true}
)

module.exports=mongoose.model("Note",noteSchema)