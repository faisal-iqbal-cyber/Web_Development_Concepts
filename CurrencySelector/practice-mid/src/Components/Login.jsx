import { useState,useContext } from "react";
import UserContext from "../Context/UserContext";
function Login() {
  const[name,setName]=useState('');
  const[password,setPassword]=useState('');
  const {setUser}=useContext(UserContext);
  function handleSubmit(e){
    e.preventDefault()
    setUser({name,password});
  }

  return (
    <div>
      <label>Name:</label>
      <input type="text" placeholder="Enter the name" value={name} onChange={(e)=>{setName(e.target.value)}} />
      <label>Password:</label>
      <input type="password" placeholder="Enter the Password" value={password} onChange={(e)=>{setPassword(e.target.value)}} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
