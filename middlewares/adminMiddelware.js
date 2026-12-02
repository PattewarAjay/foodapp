const userModel = require('../models/userModel')


module.exports = async(req, res, next)=>{
    try {
        const user = await userModel.findById(req.user);
        if(user.usertype !== "admin"){
            return res.status(400).send({
                        success:false,
                        message:"not a admin"
                    })
        } else{
            next();
        }
        
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success:false,
            message:"Un-Authrized access",
            error
        })
        
    }
}