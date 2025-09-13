import { User } from "../Models/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


//user register
export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });

    if (user)
      return res.json({ message: "User already exist", success: false });
     
    const hashpass= await bcrypt.hash(password,10)

    user = await User.create({ name, email, password:hashpass });
    res.json({ message: "User registration succesfuul",user, success: true });
  } catch (err) {
    res.json({ message: err.message });
  }
};


//user login
export const login = async (req,res)=>{
    const {email,password}= req.body
    try{
     let user= await User.findOne({email});
     if(!user)return res.json({message:'user not find',success:false})
        const validpass= await bcrypt.compare(password,user.password)
     if(!validpass) return res.json({message:'invlaid credentials',success:false})

          const token = jwt.sign({userId:user._id},"!@#$%^&*()",{
      expiresIn:'365d'
    })
        res.json({message:`welcome${user.name}`,token,success:true,})
    } catch(error){
  res.json ({message:error.message})
    }
}


//getalluser

export const users= async(req,res)=>{
    try{
        let users= await User.find().sort({creatdAt:-1});
        res.json(users)
    } catch(error){
        res.json(error,message)
    }
}


//get profile

export const profile =async (req,res)=>{
  res.json({user:req.user})
}