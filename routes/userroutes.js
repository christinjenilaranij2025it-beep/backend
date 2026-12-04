const express=require('express')
let router=express.Router()
const {signup,signin}=require('../controllers/usercontroller')
router.post('/register',signup)
router.post('/login',signin)
module.exports=router
