const userModel = require("../models/userModel");
const bcrypt= require("bcryptjs");
const JWT= require("jsonwebtoken");


//sending data
const registerController= async(req, res)=>{
    try {
        const {username, email, password,phone,address, answer}=req.body
        if(!username || !email || !password || !phone || !address || !answer){
            return res.status(500).send({
                success: false,
                message:"please provide details"
            })
        }
        
        //check exisiting or not
        const existing = await userModel.findOne({email})
        if(existing){
            return res.status(500).send({
                success:false,
                message:"email already exists"
            })
        }
        
        //hasing password
        var salt= bcrypt.genSaltSync(10)
        const hashedPassword = await bcrypt.hash(password, salt);
        //createing and saving into database
        const user= await userModel.create({username, email, password: hashedPassword,phone,address,answer})
        res.status(201).send({
            success:true,
            message:"successfully registered"
        })
    } catch (error) {
        console.log("it is a error", error);
        
    }
}

//check for login
const loginController= async(req, res)=>{
    try {
        const {email, password} = req.body
        //no empty
        if(!email || !password){
            return res.status(500).send({
            success:false,
            message:"not entered any value"
            })
        }

        //check for email
        const user= await userModel.findOne({email})
        if(!user){
            return res.status(400).send({
            success:false,
            message:"user not found"
            })
        }

        //for comparing password
        const checkpass= await bcrypt.compare(password, user.password)
        if(!checkpass){
            res.status(500).send({
                success:false,
                message:"password not matched"
            })
        }

        //for hidding usr data
        const token = JWT.sign({id: user._id}, process.env.JWT_SECRET, {
            expiresIn: "7d",
        })
        user.password=undefined;
        res.status(200).send({
            success:true,
            message:"login succesfull",
            token,
            user,
        })
    } catch (error) {
        console.log("error");
        res.status(500).send({
            success:false,
            message:"error is from login",
            error
        })
        
        
    }
}

module.exports={registerController, loginController}