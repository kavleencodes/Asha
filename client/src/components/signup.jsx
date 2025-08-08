import React,{useState} from "react";
import {getAuth,createUserWithEmailAndPassword} from "firebase/auth"
import {app} from "../firebase.jsx"

const auth=getAuth(app)
const Signuppage=()=>{

    const [email,setemail]=useState("");
    const [password,setpassword]=useState("");

    const createuser=()=>{
        createUserWithEmailAndPassword(auth,email,password)
        .then((value)=>alert('success'))
    }
    return(
        <div className="signup">
            <label>Email</label>
            <input onChange={(e)=>setemail(e.target.value)}
            value={email} 
            type="email" 
            required 
            placeholder="enter your email here" />

            <label>password</label>
            <input type="password"
            onChange={(e)=>setpassword(e.target.value)} 
            value={password}
            required 
            placeholder="enter the password here" />

            <button onClick={createuser}>sign up</button>
        </div>
    )
}
export default Signuppage