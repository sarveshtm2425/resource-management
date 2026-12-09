const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Name must contain minimum 3 characters"],
        trim: true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique: true,
        lowercase:true,
        trim: true
    },
    password: {
        type:String,
        required:[true,"password is required"],
        minlength:[8,"Password must contain atleast 8 characters"],
        trim:true
    },
    role:{
        type: String,
        default: "employee"
    },
    profilePhotoKey:{
        type : String,
        default: null
    }
    
})

module.exports =  mongoose.model("User", userSchema);