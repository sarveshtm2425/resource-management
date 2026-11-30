const User = require("../models/user")

const registerUser = async(req, res)=>{
    try{
        const {username , email, password}=req.body

        const data = new User({
            username,
            email,
            password
        })
        await data.save()
        res.status(200).json({
            success:true,
            message: "Data stred successfully",
            data: data
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Registeration failed",
            data: error
        })
    }
    
}
module.exports={registerUser}