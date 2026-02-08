const Mongoose=require("mongoose")

const userSchema=new Mongoose.Schema({
    name:String,
    email:{type:String,required:true},
    password:String
},{timestamps:true}
)

module.exports=Mongoose.model("User",userSchema)
