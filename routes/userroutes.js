const express=require('express')
const uservalidate=require('../middleware/uservalidation')
let router=express.Router()
const {signup,signin}=require('../controllers/usercontroller')
router.post('/register',uservalidate,signup)
router.post('/login',signin)
module.exports=router
