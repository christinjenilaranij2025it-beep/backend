let global=(err,req,res,next)=>{//centralized error handling
    console.log(err.stack)
    res.status(500).send("Something Went Wrong❤️😺")
    next();


}
module.exports=global