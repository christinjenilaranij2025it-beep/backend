let Users=require('../models/usermodel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const sendemail=require('../utils/gmail')

let signup=async(req,res)=>{
    const {username,password,email,role}=req.body
    //c1 verify whether user is providing all the details
    if(!username||!password||!email||!role){
        return res.json({msg:"missing fields"})
    }

//c2.check whether user already exist or not
let userFound=await Users.findOne({username})
if(userFound){
    return res.json({msg:"user already exists"})
}
//hash the password before storing them in db
let hashedpassword=await bcrypt.hash(password,10)
await Users.create({username,password:hashedpassword,email,role})
res.json({msg:"Registration Successful"})
await sendemail(email,username);

}
let signin=async (req,res)=>{
    const {email,password}=req.body
    //c1
    if(!email || !password){
        return res.json({msg:"missing fields"})
    }
    //c2.check the email is correct or not
    let userfound=await Users.findOne({email})
    if(!userfound){
        return res.json({msg:"wrong email OR PASS"})
    }
    //c3
    let passwordfound= await bcrypt.compare(password,userfound.password)
    if(!passwordfound){
        return res.json({msg:"password OR EMAIL is wrong"})
    }
    //to genrate a token
    let token=await jwt.sign({useremail:email,role:userfound.role,aud:'sece backend'},
    process.env.JWTSECRET,
    {expiresIn:'10d'}
    )
    res.json({msg:"login successful",token})
}
module.exports={signup,signin}