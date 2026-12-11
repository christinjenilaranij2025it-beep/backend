const {z}=require('zod')
let productzodschema=z.object({
    title:z.string(),
    price:z.number().min(1),
    image:z.string(),
})
  

let validation=(req,res,next)=>{
    let productvalidation=productzodschema.safeParse(req.body)
    if(!productvalidation.success) return res.status(400).json({
        msg:" Product Validation Failed"
    })
next();
}
module.exports=validation