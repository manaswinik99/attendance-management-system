import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

function Login({onLogin}){
  const [email,setEmail]=useState('employee@example.com');
  const [password,setPassword]=useState('employee123');
  async function submit(e){
    e.preventDefault();
    try{
      const res = await axios.post(API+'/auth/login',{email,password});
      localStorage.setItem('token', res.data.token);
      onLogin(res.data.user);
    }catch(err){
      alert(err.response?.data?.msg || 'Login error');
    }
  }
  return (<form onSubmit={submit}>
    <h3>Login</h3>
    <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='email'/><br/>
    <input value={password} onChange={e=>setPassword(e.target.value)} placeholder='password' type='password'/><br/>
    <button>Login</button>
  </form>);
}

function Dashboard({user}){
  const [today, setToday] = useState(null);
  const [history, setHistory] = useState([]);
  const token = localStorage.getItem('token');
  useEffect(()=>{ if(!token) return; fetchToday(); fetchHistory(); },[]);
  async function fetchToday(){ try{ const res = await axios.get(API+'/attendance/today',{headers:{Authorization:'Bearer '+token}}); setToday(res.data);}catch(e){} }
  async function fetchHistory(){ try{ const res = await axios.get(API+'/attendance/my-history',{headers:{Authorization:'Bearer '+token}}); setHistory(res.data);}catch(e){} }
  async function checkIn(){ await axios.post(API+'/attendance/checkin',{}, {headers:{Authorization:'Bearer '+token}}); fetchToday(); fetchHistory(); }
  async function checkOut(){ await axios.post(API+'/attendance/checkout',{}, {headers:{Authorization:'Bearer '+token}}); fetchToday(); fetchHistory(); }
  return (<div>
    <h2>Welcome, {user.name} ({user.role})</h2>
    <div>Today status: {today?.status || 'absent'}</div>
    <button onClick={checkIn}>Check In</button>
    <button onClick={checkOut}>Check Out</button>
    <h4>Recent Attendance</h4>
    <ul>{history.slice(0,10).map(h=>(<li key={h._id}>{h.date} - {h.status} - {h.totalHours || 0} hrs</li>))}</ul>
  </div>);
}

export default function App(){
  const [user,setUser] = useState(null);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    async function fetchMe(){
      if(!token) return;
      try{
        const res = await axios.get('http://localhost:5000/api/auth/me',{headers:{Authorization:'Bearer '+token}});
        setUser(res.data);
      }catch(e){ localStorage.removeItem('token'); }
    }
    fetchMe();
  },[]);
  if(!user) return <Login onLogin={u=>setUser(u)}/>;
  return <Dashboard user={user}/>;
}
