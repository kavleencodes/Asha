import { createContext } from "react";
import { initializeApp } from "firebase/app";
import {getAuth,createUserWithEmailAndPassword} from "firebase/auth"

const firebaseConfig = {

    apiKey: "AIzaSyDRRhvHdTAfmde1151C976nUxjvloaiskQ",
  
    authDomain: "asha-d0a76.firebaseapp.com",
  
    databaseURL: "https://asha-d0a76-default-rtdb.firebaseio.com",
  
    projectId: "asha-d0a76",
  
    storageBucket: "asha-d0a76.firebasestorage.app",
  
    messagingSenderId: "126281671841",
  
    appId: "1:126281671841:web:1ba65f6faf07e77cf1fce0"
  
  };


  const firebaseAuth=getAuth(firebaseApp);

  
  

const firebaseApp=initializeApp(firebaseConfig)

const Firebasecontext=createContext(null);


export const Firebaseprovider=(props)=>{

    const signupuserwithEmailandPassword=(email,password)=>{
        return createUserWithEmailAndPassword(firebaseAuth,email,password)
    }
    return(
        <Firebasecontext.Provider value={{signupuserwithEmailandPassword}}>
            {props.children}
        </Firebasecontext.Provider>
    )
}