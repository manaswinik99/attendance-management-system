require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const User = require('./models/User');
const Attendance = require('./models/Attendance');
const bcrypt = require('bcryptjs');

async function seed(){
  await connectDB();
  await User.deleteMany({});
  await Attendance.deleteMany({});
  const salt = await bcrypt.genSalt(10);
  const empPass = await bcrypt.hash('employee123', salt);
  const mgrPass = await bcrypt.hash('manager123', salt);
  const emp = await User.create({name:'John Employee', email:'employee@example.com', password:empPass, role:'employee', employeeId:'EMP001', department:'Engineering'});
  const mgr = await User.create({name:'Sara Manager', email:'manager@example.com', password:mgrPass, role:'manager', employeeId:'MGR001', department:'HR'});
  // sample attendance for last 5 days for employee
  const d = new Date();
  for(let i=0;i<5;i++){
    const dd = new Date(d.getTime() - i*24*60*60*1000);
    const dateStr = dd.toISOString().slice(0,10);
    await Attendance.create({userId:emp._id, date:dateStr, checkInTime:new Date(dd.setHours(9,0,0,0)), checkOutTime:new Date(dd.setHours(18,0,0,0)), totalHours:9});
  }
  console.log('Seed data created');
  process.exit(0);
}

seed();
