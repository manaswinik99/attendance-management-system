const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const { Parser } = require('json2csv');

// simple manager check middleware
async function requireManager(req,res,next){
  if(req.user.role !== 'manager') return res.status(403).json({msg:'Managers only'});
  next();
}

router.get('/all', auth, requireManager, async (req,res)=>{
  const items = await Attendance.find().populate('userId','name email employeeId department').sort({date:-1}).limit(1000);
  res.json(items);
});

router.get('/summary', auth, requireManager, async (req,res)=>{
  // total employees, present today, absent today
  const date = new Date().toISOString().slice(0,10);
  const present = await Attendance.countDocuments({date, checkInTime: {$exists:true}});
  const total = await User.countDocuments();
  const absent = total - present;
  res.json({total, present, absent, date});
});

router.get('/export', auth, requireManager, async (req,res)=>{
  const items = await Attendance.find().populate('userId','name email employeeId department');
  const data = items.map(i=>({date:i.date, name:i.userId?.name, email:i.userId?.email, employeeId:i.userId?.employeeId, checkInTime:i.checkInTime, checkOutTime:i.checkOutTime, status:i.status, totalHours:i.totalHours}));
  const parser = new Parser();
  const csv = parser.parse(data);
  res.header('Content-Type','text/csv');
  res.attachment('attendance-export.csv');
  res.send(csv);
});

module.exports = router;
