import { useDispatch } from "react-redux";
import {useState} from 'react'
import {addTodo} from '../features/todo/todoSlice'

function AddTodo() {
  const[input,setInput]=useState('');
  const dispatch=useDispatch();
  
  function handleSubmit(e){
    e.preventDefault();
    dispatch(addTodo(input))
    setInput('');
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
      <h1>Todo-List</h1>
      <input type="text"  placeholder="Enter Your Todo" value={input} onChange={(e)=>{setInput(e.target.value)}}/>
      <button type="submit">Add</button>
      </form>
      
    </div>
  )
}

export default AddTodo
