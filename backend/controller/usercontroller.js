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

const loginUser = async(req,res)=>{
    try{
        const {email, password}=req.body;
        const user = await User.findOne({email})
        const validpassword = await bcrypt.compare(password,user.password)
        //if(!user){
        //    return res.atatus(400).json({
        //        success:false,
        //        message: "No user id found"
        //    })
        //}
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password is wrong"
            })
        }
        const token = jwt.sign({
            id : user._id,
            role:"user"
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
        res.status(500).json({
            success:false,
            message:error
        })
    }
}

const getUser = async (req,res)=>{
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data displayed successfully",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:"data display failed"
        })
    }
}
module.exports={registerUser , loginUser , getUser}