

function App() {
  const signupuser=()=>{
    createUserWithEmailAndPassword(auth,'kav@gmail.com','kavleen')
    .then((value)=>console.log(value))

  }

  const conterstate=useContext(Countercontext)
  console.log(conterstate)
 

  return (
    <>
      <div>
        
        {/* <img src="/aasha.png" alt="Aasha logo" width="200" height="200" /> */}
      </div>
    </>
  )
}

export default App
