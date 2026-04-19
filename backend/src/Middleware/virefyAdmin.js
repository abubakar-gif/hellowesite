const verifyAdmin = (req,res,next) =>{
  if(req.role !== "admin"){
  return res.status(403).send({success : false , message:"Your are not authoriized to pperform this action"})
  }
  next();
}


module.exports = verifyAdmin