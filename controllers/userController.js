const userModel = require("../models/userModel")
const { use } = require("../routes/userroutes")
const bcrypt=require('bcryptjs');

const getUserController =  async(req, res)=>{
    try {
        const user= await userModel.findOne({_id: req.user}).populate({
  path: "orders",
  populate: {
    path: "foods",
    model: "food"
  }
});
        //validation
        if(!user){
            return res.status(404).send({
                success:false,
                message:"user not found"
            })
        }
        //hide passsword
        user.password = undefined
        //reps
        res.status(200).send({
            success:true,
            message:"user get succesfull",
            user
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error in getting user api",
            error
        })
        
    }
}


const updateUserController=async(req, res)=>{
    try {
        //find user
        const user = await userModel.findById({_id: req.user})
        //validation
        if(!user){
            return res.status(404).send({
                success:false,
                message: 'user not found 1'
            })
        }
        const {username, address, phone}= req.body;
        if(username) user.username = username
        if(address) user.address= address
        if(phone) user.phone = phone
        //saving 
        await user.save()
        res.status(200).send({
            success:true,
            message:"user updated"
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:"error in updating user api",
            error
        })
    }
}

const resetPasswordControllers = async(req,res)=>{
    try {
        const {email, Newpassword, answer}= req.body
        if(!email || !Newpassword || !answer){
            return res.status(500).send({
            success:false,
            message:"provide all data"
        })  
        }
        
        const user = await userModel.findOne({email, answer})
        if(!user){
            res.status(500).send({
            success:false,
            message:"user deatils not matched"
        })    
        }

        var salt= bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(Newpassword, salt);
        user.password = hashedPassword
        await user.save()
        res.status(200).send({
            success:true,
            message:"password reset succesfull"
        })
         
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"error at reseting pass api",
            error
        })        
    }
}

const deleteProfileController =async(req, res)=>{
    try {
        await userModel.findByIdAndDelete(req.params.id);
        res.status(200).send({
            success:true,
            message:"successfully deleted user"
        })
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"user not deleted",
            error
        }) 
        
    }
}

module.exports={getUserController, updateUserController, resetPasswordControllers , deleteProfileController}