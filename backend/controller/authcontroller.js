const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()

const registerUser = async(req, res)=>{
    try{
        const {username , email, password}=req.body

        const hashpassword = await bcrypt.hash(password,10)
        const data = new User({
            username,
            email,
            password: hashpassword
        })
        await data.save()
        res.status(200).json({
            success:true,
            message: "Data stred successfully",
            data: data
        })
    }catch(error){
        if(error.name === "ValidationError"){
            return res.status(400).json({
                success:false,
                message: error.message
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Email alredy exist"
            })
        }
        res.status(500).json({
            success:false,
            message:"Registeration failed",
            data: error
        })
    }
    
}

const loginUser = async(req,res,next)=>{
    try{
        const {email, password}=req.body;
        const user = await User.findOne({email})
        
        if(!user){
            return res.status(400).json({
                success:false,
                message: "No user id found"
            })
        }

        const validpassword = await bcrypt.compare(password,user.password)

        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password is wrong"
            })
        }
        const token = jwt.sign({
            id : user._id,
            role: user.role
        },
        process.env.JWT_SECRET,{
            expiresIn:"1d"
        }
    )
        res.status(200).json({
            success:true,
            message:"Login successful",
            token: token,
            user:{
                id:user._id,
                name: user.username,
                email:user.email,
            }
        })
    }catch(error){
        next(error)
    }
}


module.exports={registerUser , loginUser }