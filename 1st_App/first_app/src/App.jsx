import React, { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar';
import New from './Components/New';
function App() {
  const[state, setState]=useState(3)
  const[greeting, setGreeting]=useState("Hi! I am Faisal Iqbal")
  const placeholder="Enter Your Name";
  return (

    <div>
      <Navbar home="Home" about="About" contact="Contact"/>
      <h1>This is my Navbar </h1>
      <New state={state} greeting={greeting} placeholder={placeholder}/>
    </div>
       
  )
}

export default App
