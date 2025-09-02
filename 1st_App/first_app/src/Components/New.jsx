import React, { useState } from 'react'

function New(props) {
    const[count, setCount]=useState(0)
    const[count1, setCount1]=useState(0)
    const[state,setState]=useState(props.state)
    const[greeting,setGreeting]=useState(props.greeting)
    const[msg,setMsg]=useState('')
    const[visible, setVisible]=useState(true);
    const display=()=>{
        setState(state+props.state);
    }
    const salam=()=>{
        setGreeting("Nice To Meet Yo Mr. Faisal Iqbal !!")
    }
    const check=(event)=>{
            setMsg(event.target.value)
    }
    const toggle=()=>{
        setVisible(!visible);
    }
  return (
    
    <div>
        <br/><br/><br/>
        <h1>Increment:</h1>
        <h3>Count : {count}</h3>
      <button type='button' className='button' onClick={()=>setCount(count+1)}>Click Here</button>
        <h1>Decrement:</h1>
        <h3>Count : {count1}</h3>
      <button type='button' className='button1' onClick={()=>setCount1(count1-1)}>Click Here</button>
      <h1>State: {state}</h1>
        <button type='button' onClick={display}>Click Here To Change State</button> 
        <br/><br/>
       <h1>Greeting: {greeting}</h1>
        <button type='button' onClick={salam}>Click Here for Greeting</button>
        <br/><br/>
        <label htmlFor="">Name :</label>
        <input type="text" name="name" id="name" value={msg} placeholder={props.placeholder} onChange={check}/>
        <h2>{msg}</h2>
        <h1>Visible: {visible.toString()}</h1>
        <button type='button' onClick={toggle}>Click here for Toggle</button>
    </div>
  )
}

export default New
