const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const moment = require('moment'); // not in deps but optional. we'll avoid using it

function todayStr(){
  const d = new Date();
  return d.toISOString().slice(0,10);
}

// Checkin
router.post('/checkin', auth, async (req,res)=>{
  try{
    const date = todayStr();
    let att = await Attendance.findOne({userId:req.user._id, date});
    if(att && att.checkInTime) return res.status(400).json({msg:'Already checked in'});
    if(!att) att = new Attendance({userId:req.user._id, date});
    att.checkInTime = new Date();
    // status: if checkin after 09:30 - mark late (simple rule)
    const hour = att.checkInTime.getHours();
    const minute = att.checkInTime.getMinutes();
    if(hour>9 || (hour===9 && minute>30)) att.status='late';
    await att.save();
    res.json(att);
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

// Checkout
router.post('/checkout', auth, async (req,res)=>{
  try{
    const date = todayStr();
    let att = await Attendance.findOne({userId:req.user._id, date});
    if(!att || !att.checkInTime) return res.status(400).json({msg:'Not checked in yet'});
    if(att.checkOutTime) return res.status(400).json({msg:'Already checked out'});
    att.checkOutTime = new Date();
    const diff = (att.checkOutTime - att.checkInTime)/1000/3600; // hours
    att.totalHours = Math.round(diff*100)/100;
    await att.save();
    res.json(att);
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

// My history
router.get('/my-history', auth, async (req,res)=>{
  try{
    const items = await Attendance.find({userId:req.user._id}).sort({date:-1}).limit(365);
    res.json(items);
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

// My summary for current month (simple)
router.get('/my-summary', auth, async (req,res)=>{
  try{
    const now = new Date();
    const month = now.toISOString().slice(0,7); // yyyy-mm
    const items = await Attendance.find({userId:req.user._id, date: new RegExp('^'+month)});
    const present = items.filter(i=>i.checkInTime).length;
    const late = items.filter(i=>i.status==='late').length;
    res.json({present,late,total:items.length});
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

// Today's status
router.get('/today', auth, async (req,res)=>{
  try{
    const date = todayStr();
    const att = await Attendance.findOne({userId:req.user._id, date});
    res.json(att || {date, status:'absent'});
  }catch(e){
    res.status(500).json({msg:e.message});
  }
});

module.exports = router;
