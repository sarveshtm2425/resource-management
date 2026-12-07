const User= require("../models/user")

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

const getuserbyId = async(req,res)=>{
    try{
        const userdata = await User.findById(req.User.id).select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched successfully",
            data:userdata
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const updateuserprofile = async(req,res,next)=>{
    try{
        const {id, username, email}=req.body;
        const update={}
        if(id === undefined){
            return res.status(400).json({
                success:false,
                message:"no values to be updated "
            })
        }
        if(username !== undefined) update.username=username;
        if(email !==undefined) update.email = email;

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"no values to be updated"
            })
        }

        const updateuser = await User.findByIdAndUpdate(id,update,
            {
                new:true,
                runValidators:true
            }
        ).select("-password")

        if(!updateuser){
            return res.status(400).json({
                seccess:false,
                message:"no user found"
            })
        }

        res.status(200).json({
            success:true,
            message:"Data updated successfully"
        })
    }catch(error){
        next(error);
    }
}
module.exports={getUser , getuserbyId, updateuserprofile}