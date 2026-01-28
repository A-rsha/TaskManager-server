const UserDb = require("../models/User")
const bcrypt= require('bcrypt')
const jwt =require('jsonwebtoken')
const register=async(req,res)=>{
    try {
        const {name,email,password}=req.body

        if(!name || !email || !password ){
            return res.status(400).json({message:"All fields are required"});
        }

        const userExist =  await UserDb.findOne({email})
        if(userExist){
            return res.status(400).json({error:"Email already exist"})
        }

        const hashedPassword = await bcrypt.hash(password,10);

        const newUser = new UserDb({
            name,
            email,
            password:hashedPassword
        })
         await newUser.save()
         res.status(201).json({message:"User registered successfully",newUser})
       
    } catch (error) {
                res.status(error.status || 500).json({ error: error.message || "Internal server error"})
    }
}

const login=async(req,res)=>{
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:"All fields are required"});
        }

        const userExist = await UserDb.findOne({email})
        if(!userExist){
            return res.status(400).json({error:"user not found"})
        }

        const isMatch = await bcrypt.compare(password, userExist.password);
        if(!isMatch){
            return res.status(400).json({error:"Invalid credentials"})
        }
        
        const token = jwt.sign(
            {id:userExist._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        )

          res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: userExist._id,
        name: userExist.name,
        email: userExist.email,
      },
    });

    } catch (error) {
               res.status(err.status || 500).json({ error: error.message || "Internal server error"})
    }
}

module.exports={
    register,
    login
}