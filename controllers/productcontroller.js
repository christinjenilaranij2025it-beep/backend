const product=require('../models/productmodels')
//create

let createproduct= async(req,res)=>{
try{
    await product.create(req.body)
    res.status(200).json({msg:"product saved"})
}catch(error){
    res.json({msg:error.message})
}    
}
let bulkproducts=async(req,res)=>{
try{
    await product.insertMany(req.body)
    res.status(201).json({msg:"product saved"})
}catch(error){
    res.json({msg:error.message})
}    
}
//read
let fetchedallproducts=async(req,res)=>{
try{
   let productlimit=req.query.maxlimit 
   let fetchedproducts=await product.find().limit(productlimit);
   res.status(200).json(fetchedproducts)
   //consloe.log(req.query)
}catch(error){
    res.json({msg:error.message})
}    
}
let fetchedproduct = async (req, res) => {
    try {
        let productid = req.query.pid;

        let fetchedproduct = await product.findById(productid);

        res.status(200).json(fetchedproduct);

    } catch (error) {
        res.json({ msg: error.message });
    }
}
//update
let updateproducts=async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndUpdate(proid,req.body);
        res.json({msg:"product is updated succesfully"})
    }catch (error){
        res.json({msg:error.message})
    }
}
//delete
let deleteproduct=async(req,res)=>{
    try{
        let proid=req.params.id
        await product.findByIdAndDelete(proid);
        res.json({msg:"product is deleted succesfully"})

    }catch (error){
        res.json({msg:error.message})
    }
}
module.exports={createproduct,bulkproducts,fetchedallproducts, fetchedproduct, updateproducts,deleteproduct}