const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

router.post('/register', async (req,res)=>{
  try{
    const {name,email,password,role,employeeId,department} = req.body;
    if(!name||!email||!password) return res.status(400).json({msg:'Missing fields'});
    let user = await User.findOne({email});
    if(user) return res.status(400).json({msg:'User exists'});
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    user = new User({name,email,password:hashed,role,employeeId,department});
    await user.save();
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'secret',{expiresIn:'7d'});
    res.json({token,user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const isMatch = await require('bcryptjs').compare(password, user.password);
    if(!isMatch) return res.status(400).json({msg:'Invalid credentials'});
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET || 'secret',{expiresIn:'7d'});
    res.json({token,user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

router.get('/me', auth, (req,res)=>{
  res.json(req.user);
});

module.exports = router;
