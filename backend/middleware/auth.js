const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async function(req,res,next){
  const token = req.header('Authorization')?.replace('Bearer ','') || req.query.token;
  if(!token) return res.status(401).json({msg:'No token'});
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = await User.findById(decoded.id).select('-password');
    if(!req.user) return res.status(401).json({msg:'Invalid token'});
    next();
  }catch(e){
    return res.status(401).json({msg:'Token error'});
  }
}
