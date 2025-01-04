import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import genratetokenandsetcookie from "../utils/generateToken.js";

export const loginUser=async (req,res)=>{
    try {
        const {username, password}=req.body;
        
        const user=await User.findOne({username})
        const isPasswordCorrect=await bcrypt.compare(password,user?.password || "");
        if(!user || !isPasswordCorrect){
            res.status(400).json({error:"invalid credentials"});
        }
        genratetokenandsetcookie(user._id,res);
        res.status(200).json({
            _id:user._id,
            fullname:user.fullname,
            username:user.username,
            profilePic:user.profilePic
        })
    } catch (error) {
        console.log("Error in login up controller",error.message);
        res.status(500).json({error:"internal server error"});
    }
    
}
export const logoutuser= async (req,res)=>{
    try {
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({message:"loggedout successfully.."})
    } catch (error) {
        console.log("Error in login up controller",error.message);
        res.status(500).json({error:"internal server error"});
    }
    
}
export const SignupUser= async (req,res)=>{
    try {
        const {fullname,username,password,confirmpassword,gender} = req.body;

        if(password!==confirmpassword){
        return res.status(400).json({error:"Password doesnot match"});
        }
        const user=await User.findOne({username});
        if(user){
            return res.status(400).json({error:"User already exists"});
        }

        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);

        const girlProfilePic=`https://avatar.iran.liara.run/public/girl?username=${username}`;
        const boyProfilePic=`https://avatar.iran.liara.run/public/boy?username=${username}`;

        const newUser=new User({
            fullname:fullname,
            username:username,
            password:hashedPassword,
            gender:gender,
            profilePic : gender==="male"?boyProfilePic : girlProfilePic
        })
        if(newUser){
            genratetokenandsetcookie(newUser._id,res);
            await newUser.save();
            
            res.status(201).json({
            _id:newUser._id,
            fullname:newUser.fullname,
            profilePic:newUser.profilePic
        })} else{
            res.status(400).json({error:"Invalid user data"});
        }
        
    } catch (error) {
        console.log("Error in sign up controller",error.message);
        res.status(500).json({error:"internal server error"});
    }
    
}