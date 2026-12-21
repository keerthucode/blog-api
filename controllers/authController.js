const User=require("../models/User");
const bcrypt = require("bcrypt");
const jwt=require("jsonwebtoken");

exports.register = async (req,res)=>{
    try{
        const{name,email,password}=req.body;

        const existingUser=await User.findOne({
            where:{email}
        });
        if(existingUser){
            return res.status(400).json({
                message:"Email already exists"
            });
        }
        const hashedPassword=await bcrypt.hash(
            password,
            10
        );
        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });
        res.status(201).json({
            message:"User registered succesfully",
            user
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};
exports.login=async(req,res)=>{
    try{ 

        const{email,password}=req.body;

        const user=await User.findOne({
            where:{email}
        });
        if(!user){
            return res.status(400).json({
                message:"Invalid credintals"
            });
        }
        const isMatch=await bcrypt.compare(
            password,
            user.password
        );
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid credintals"
            });
        }
        const token=jwt.sign(
            {
                id:user.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1d"
            }
        );
        res.status(200).json({
            message:"Login successful",
            token
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });

    }
};
    
