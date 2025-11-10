import UserModel from "../models/User.js"
import bcrypt from "bcryptjs"

export const Register = async (req, res) => {
    try {
        const {userName, email, password} = req.body
        // Validate input
        if (!userName || !email || !password){
            return res.status(400).json({success:false, message: "All fields are required"})
        }
        
        // Check if user already exists
        const ExistUser = await UserModel.findOne({email})
        if (ExistUser){
            return res.status(409).json({success:false, message: "User Already Exist Please Login"})
        }

        // Hash password 
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const NewUser = new UserModel({
            userName, email, password: hashedPassword
        });

        await NewUser.save();
        // Return success
        return res.status(201).json({
            success:true, 
            message: "User Register Successfully", 
            user: NewUser})
    } catch (error){
        return res.status(402).json({success:false, message: "Internal server error"})
    }
}

export const Login = async(req,res) => {
    try {
        const {email, password} = req.body

        // Validate input
        if (!email || !password){
            return res.status(400).json({success:false, message: "All fields are required"})
        }

        // Check if user already exists
        const FindUser = await UserModel.findOne({email})
        if (!FindUser){
            return res.status(409).json({success:false, message: "User Not Found"})
        }

        const CheckPassword = await bcrypt.compare(password, FindUser.password)
        if (!CheckPassword){
            return res.status(409).json({success:false, message: "Password Is Invalid"})
        }

        return res.status(201).json({
            success:true, 
            message: "User Login Successfully", 
            user: FindUser})
    } catch (error){
        console.log(error)
        return res.status(402).json({success:false, message: "Internal server error"})
    }
}
