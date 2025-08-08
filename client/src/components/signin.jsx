import React,{useState} from "react";

import {getAuth,signInWithEmailAndPassword} from "firebase/auth"
import { app } from "../firebase.jsx";
const auth=getAuth(app);
const Signin=()=>{

    const [email,setemail]=useState('');
    const [password,setpassword]=useState('');

    const signinUser=()=>{
        signInWithEmailAndPassword(auth,email,password).then(value=>console.log('success'))
        .catch(error=>console.log("invalid details ", error))
    }
    return(
        <div>
            <label>enter your email</label>
            <input 
            type="email" 
            placeholder="enter your email"
            onChange={(e)=>setemail(e.target.value)}
            />

            <label>enter your password</label>
            <input type="password" placeholder="enter your password"
            onChange={(e)=>setpassword(e.target.value)}
            value={password}
            />

            <button onClick={signinUser}>sign in </button>
        </div>
    )
}

export default Signin