import React,{useState} from 'react'

export default function SignUp() {
  const [name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");
  const collecetData=()=>{
    console.warn(name,email,password)
  }
  
  return (
    <>
    <div className= "register">
    <h1> Register</h1>
    <input className=" inputBox" type="text" value= {name} onChange={(e)=>setName(e.target.value)} placeholder="Enter Name "/>
    <input className=" inputBox" type="text" value= {email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email "/>
    <input className=" inputBox" type="password" value= {password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter Password"/>
    {/* <button onClick={collecetData} className=" appButton" type="button">Sign Up</button> */}
    <h4>
       you have already  Account 
    </h4>
     <button onClick={collecetData} className=" appButton" type="button">Sign In</button>
    </div>
    </>
  );
}
