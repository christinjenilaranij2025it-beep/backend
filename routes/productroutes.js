
const express=require('express')
const validate=require('../middleware/validation')
const auth=require('../middleware/authentication')
const accessroles=require('../middleware/authorization')
const{createproduct,bulkproducts,fetchedallproducts, fetchedproduct, updateproducts,deleteproduct}=require('../controllers/productcontroller')
const router=express.Router()
router.post('/products',auth,accessroles("seller","admin"),validation,createproduct)
router.post('/bulkproducts',auth,accessroles("seller","admin"),bulkproducts)
router.get('/products',auth,fetchedallproducts)
router.get('/product',auth,fetchedproduct)
router.patch('/products/:id',auth,accessroles("seller","admin"),updateproducts)
router.delete('/products/:id',auth,accessroles("seller","admin"),deleteproduct)
module.exports=router